import { CurencyService } from '@modules/curency/curency.service';
import { OrderService } from '@modules/orders/order.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { ForbiddenException, forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { OrderRepositoryInterface } from './interfaces/order.interface';
import { I18nContext } from 'nestjs-i18n';
import { uid } from 'uid';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CommissionService } from '@modules/commission/commission.service';
import { ToursService } from '@modules/tours/tours.service';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { AppUserService } from '../users/user.service';
import { AppCreateOrderDto, AppCreateOrderWebDto } from './dto/app-create-order.dto';
import { ReqUpdateOrderDto } from './dto/req.order.dto';
import { EStatusOrder } from '@modules/shared/enums/status.enum';
import { AppWalletService } from '../wallets/wallet.service';
import { AppTransactionService } from '../transactions/transaction.service';
import { createHmac } from 'crypto';
import { Order } from '@modules/shared/entities/order.entity';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { UsersRepositoryInterface } from '@modules/users/interfaces/users.interface';
import { User } from '@modules/shared/entities/user.entity';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';

@Injectable()
export class AppOrderService {
    constructor(
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
        @Inject('OrderRepositoryInterface')
        private readonly main_repository: OrderRepositoryInterface,
        @Inject('GiftRepositoryInterface')
        private readonly gift_repository: GiftRepositoryInterface,
        @Inject('TourRepositoryInterface')
        private readonly tour_repository: ToursRepositoryInterface,
        @Inject('UserRepositoryInterface')
        private readonly user_repository: UsersRepositoryInterface,
        private readonly configService: ConfigService,
        private readonly curencyService: CurencyService,
        private readonly orderService: OrderService,
        private readonly tourService: ToursService,
        private readonly commissionService: CommissionService,
        private readonly priceService: TourPriceService,
        private readonly serviceService: TourServiceService,
        private readonly userService: AppUserService,
        @Inject(forwardRef(() => AppWalletService))
        private readonly walletService: AppWalletService,
        @Inject(forwardRef(() => AppTransactionService))
        private readonly transactionService: AppTransactionService,
        private readonly rabbitMqService: RabbitMqService

    ) {
    }
    async createOrder(body: AppCreateOrderDto, user: User, other) {
        const { curency } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const checkOrderDetail: any = await this.main_repository.findOneByCondition(
            {
                product_id: body?.product_id,
                customer_id: user?._id,
                status: EStatusOrder.processing
            },
            null,
            {
                sort: {
                    updated_at: -1
                }
            }
        );
        if (checkOrderDetail && body?.status !== EStatusOrder.success) {
            return this.updateOrder(checkOrderDetail?._id, body, {
                curency, user
            });
        } else {
            let orderDetail: any = {
                date: body?.date,
                name: body?.name,
                pick_up: body?.pick_up,
                address: body?.address,
                email: body?.email,
                whatsapp: body?.whatsapp,
                messager: body?.messager,
                type: body?.type,
                type_pay: body?.type_pay,
                product_id: body?.product_id,
                status: body?.status === EStatusOrder.success ? EStatusOrder.success : EStatusOrder.processing,
                code: uid(10),
            };

            const checkProductId = await this.tourService.findOne(body?.product_id);

            if (checkProductId) {
                let total = 0;
                let total_cost = 0;
                let discount = body?.discount || 0;
                let line_item = [];
                let extension = [];

                // Pick location_go
                let cost_location_go = 0;
                for await (const item_location_go of checkProductId?.location_go) {
                    if (item_location_go?.displayName === body?.pick_up) {
                        cost_location_go = item_location_go?.price || 0;
                        break;
                    }
                }

                const line_item_getPrice = body?.line_item.map((item) =>
                    this.getPrice(item?.id, item?.quality, cost_location_go),
                );
                const line_item_getPriceService = body?.extension.map((item) =>
                    this.getPriceService(item?.id, item?.quality, item?.type),
                );
                for await (const item of line_item_getPrice) {
                    total += item.total;
                    total_cost += item.total_cost;
                    line_item.push(item);
                }
                for await (const item of line_item_getPriceService) {
                    total += item.total;
                    extension.push(item);
                }
                if (body?.extensionPrivate) {
                    for await (const item of body?.extensionPrivate) {
                        extension.push({
                            id: item.id,
                            type: "service-customize",
                            name: item.name,
                            quality: item.quality,
                            price: item.price,
                            total: item.price * item.quality,
                            discount: 0
                        });
                        total += item.price * item.quality;
                    }
                }

                const curency_setting = await this.curencyService.serviceGetOne('vnd');
                orderDetail.line_item = line_item;
                orderDetail.extension = extension;
                orderDetail.price = {
                    total: total,
                    discount: discount < total ? discount : 0,
                    total_cost: total_cost,
                    total_convert_vn: total * curency_setting.transfer,
                };
                const paxQuantity = body.line_item.reduce(
                    (sum, item) => sum + item.quality,
                    0,
                );
                orderDetail.pax = paxQuantity
                orderDetail.total = total

                const comission = checkProductId?.commission || 0;
                const comissionDeal = paxQuantity * comission;
                orderDetail.commission = comissionDeal
                orderDetail.provider_code = user?.provider_code
                orderDetail.vendorId = checkProductId?.vendorId
                orderDetail.customer_id = user._id
                const infoCreate = await this.orderService.serviceCreate(orderDetail);
                // Update user neu user la firstOrder
                // isFirstOrder
                const serviceInfo = await this.orderService.serviceGetInfo(
                    { ...orderDetail, _id: infoCreate?._id },
                    {
                        lang: lang,
                        default_lang: default_lang,
                        curency,
                        user
                    },
                );
                // if (body?.status === EStatusOrder.success) {
                //     await this.rabbitMqService.addQueueExchanges("order", "order-mail", infoCreate._id)
                // }
                if (user?.isFirstOrder) {
                    await Promise.all([
                        // this.commissionService.createCommission({
                        //     orderId: infoCreate?._id,
                        //     paxQuantity,
                        //     commission: checkProductId.commisison,
                        //     commissionFirstDeal: checkProductId.commisison_first_deal,
                        // }),
                        this.userService.updateFirstDeal(user)
                    ])
                }
                return this.serviceGetPayData(body?.type_pay, {
                    ...serviceInfo,
                    userId: user?._id
                }, lang);
            } else {
                throw new NotFoundException();
            }
        }

    }


    async createOrderWeb(body: AppCreateOrderWebDto, other) {
        const { curency } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;

        let orderDetail: any = {
            date: body?.date,
            name: body?.name,
            pick_up: body?.pick_up,
            address: body?.address,
            email: body?.email,
            whatsapp: body?.whatsapp,
            messager: body?.messager,
            type: body?.type,
            type_pay: body?.type_pay,
            product_id: body?.product_id,
            callback: body?.callback,
            status: EStatusOrder.processing,
            code: uid(10),
        };

        const checkProductId = await this.tourService.findOne(body?.product_id);

        if (checkProductId) {
            let total = 0;
            let total_cost = 0;
            let discount = 0;
            let line_item = [];
            let extension = [];

            // Pick location_go
            let cost_location_go = 0;
            for await (const item_location_go of checkProductId?.location_go) {
                if (item_location_go?.displayName === body?.pick_up) {
                    cost_location_go = item_location_go?.price || 0;
                    break;
                }
            }

            const line_item_getPrice = body?.line_item.map((item) =>
                this.getPrice(item?.id, item?.quality, cost_location_go),
            );
            const line_item_getPriceService = body?.extension.map((item) =>
                this.getPriceService(item?.id, item?.quality, item?.type),
            );
            for await (const item of line_item_getPrice) {
                total += item.total;
                total_cost += item.total_cost;
                line_item.push(item);
            }
            for await (const item of line_item_getPriceService) {
                total += item.total;
                extension.push(item);
            }

            const curency_setting = await this.curencyService.serviceGetOne('vnd');
            orderDetail.line_item = line_item;
            orderDetail.extension = extension;
            orderDetail.price = {
                total: total,
                discount: discount,
                total_cost: total_cost,
                total_convert_vn: total * curency_setting.transfer,
            };
            const paxQuantity = body.line_item.reduce(
                (sum, item) => sum + item.quality,
                0,
            );
            orderDetail.pax = paxQuantity
            orderDetail.total = total

            const comission = checkProductId?.commission || 0;
            const comissionDeal = paxQuantity * comission;
            orderDetail.commission = comissionDeal
            orderDetail.vendorId = checkProductId?.vendorId
            const infoCreate = await this.orderService.serviceCreate(orderDetail);
            // Update user neu user la firstOrder
            // isFirstOrder
            const serviceInfo = await this.orderService.serviceGetInfo(
                { ...orderDetail, _id: infoCreate?._id },
                {
                    lang: lang,
                    default_lang: default_lang,
                    curency
                },
            );

            return this.serviceGetPayData(body?.type_pay, {
                ...serviceInfo
            }, lang);
        } else {
            throw new NotFoundException();
        }
    }

    async updateOrder(id, body: ReqUpdateOrderDto, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const orderDetailJson = await this.main_repository.findOneById(id);
        const checkProductId = await this.tourService.findOne(orderDetailJson?.product_id as any);

        if (checkProductId) {
            let orderDetail: any = {
                date: body?.date ? body?.date : orderDetailJson?.date,
                name: body?.name ? body?.name : orderDetailJson?.name,
                pick_up: body?.pick_up ? body?.pick_up : orderDetailJson?.pick_up,
                address: body?.address ? body?.address : orderDetailJson?.address,
                email: body?.email ? body?.email : orderDetailJson?.email,
                whatsapp: body?.whatsapp ? body?.whatsapp : orderDetailJson?.whatsapp,
                messager: body?.messager ? body?.messager : orderDetailJson?.messager,
                type: body?.type ? body?.type : orderDetailJson?.type,
                type_pay: body?.type_pay ? body?.type_pay : orderDetailJson?.type_pay,
                product_id: body?.product_id ? body?.product_id : orderDetailJson?.product_id,
                status: EStatusOrder.processing,
                code: uid(10),
            };
            let total = 0;
            let total_cost = 0;
            let discount = 0;
            let line_item = [];
            let extension = [];

            // Pick location_go
            let cost_location_go = 0;
            for await (const item_location_go of checkProductId?.location_go) {
                if (item_location_go?.displayName === body?.pick_up) {
                    cost_location_go = item_location_go?.price || 0;
                }
            }

            const line_item_getPrice = body?.line_item.map((item) =>
                this.getPrice(item?.id, item?.quality, cost_location_go),
            );
            const line_item_getPriceService = body?.extension.map((item) =>
                this.getPriceService(item?.id, item?.quality, item?.type),
            );
            for await (const item of line_item_getPrice) {
                total += item.total;
                total_cost += item.total_cost;
                line_item.push(item);
            }
            for await (const item of line_item_getPriceService) {
                total += item.total;
                extension.push(item);
            }

            const curency_setting = await this.curencyService.serviceGetOne('vnd');
            orderDetail.line_item = line_item;
            orderDetail.extension = extension;
            orderDetail.price = {
                total: total,
                discount: discount,
                total_cost: total_cost,
                total_convert_vn: total * curency_setting.transfer,
            };
            const paxQuantity = body.line_item.reduce(
                (sum, item) => sum + item.quality,
                0,
            );
            orderDetail.total = total
            orderDetail.pax = paxQuantity

            const comission = checkProductId?.commission || 0;
            const comissionDeal = paxQuantity * comission;
            orderDetail.commission = comissionDeal
            orderDetail.provider_code = user?.provider_code
            orderDetail.vendorId = checkProductId?.vendorId
            const infoCreate = await this.main_repository.update(id, {
                ...orderDetail,
                customer_id: user._id,
            });

            // Update user neu user la firstOrder
            // isFirstOrder
            const serviceInfo = await this.orderService.serviceGetInfo(
                { ...orderDetail, _id: infoCreate?._id },
                {
                    lang: lang,
                    default_lang: default_lang,
                    curency,
                    user
                },
            );

            // await Promise.all([
            //     this.commissionService.createCommission({
            //         orderId: infoCreate?._id,
            //         paxQuantity,
            //         commission: checkProductId.commisison,
            //         commissionFirstDeal: checkProductId.commisison_first_deal,
            //     }),
            //     this.userService.updateFirstDeal(user)
            // ])
            return this.serviceGetPayData(body?.type_pay, {
                ...serviceInfo,
                userId: user?._id
            }, lang);
        } else {
            throw new NotFoundException();
        }
    }

    async getOrder(id: IdMongodb, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;

        const orderDetail: any = await this.orderService.serviceGetOne(id, user);
        if (orderDetail) {
            const serviceInfo = await this.orderService.serviceGetInfo(
                orderDetail.toJSON(),
                {
                    ...other,
                    lang: lang,
                    default_lang: default_lang,
                    user
                },
            );

            return this.serviceGetPayData(orderDetail?.type_pay, serviceInfo, lang);
        } else {
            throw new NotFoundException();
        }
    }

    async getOrderWeb(code: string, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;

        const orderDetail: any = await this.orderService.serviceGetOneByCode(code);
        if (orderDetail) {
            const serviceInfo = await this.orderService.serviceGetInfo(
                orderDetail.toJSON(),
                {
                    ...other,
                    lang: lang,
                    default_lang: default_lang
                },
            );

            return this.serviceGetPayData(orderDetail?.type_pay, serviceInfo, lang);
        } else {
            throw new NotFoundException();
        }
    }

    async getAllOrder(query, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let options: any = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
            sort: {
                updated_at: -1,
            }
        }
        const orderList = await this.main_repository.findAll({
            customer_id: user?._id
        }, null, options);
        if (orderList) {
            let dataItems = [];
            for (let index = 0; index < orderList.items.length; index++) {
                const item: any = orderList.items[index];
                const itemContent = await this.orderService.serviceGetInfo(item.toJSON(), {
                    ...other,
                    lang: lang,
                    default_lang: default_lang,
                })
                dataItems.push(itemContent)
            }
            return {
                count: orderList?.count,
                items: dataItems
            }
        } else {
            throw new NotFoundException();
        }
    }

    async getPrice(id: IdMongodb, quality: number, cost_location_go: number) {
        let total = 0;
        let price = 0;
        let discount = 0;
        let total_cost = 0;

        const priceInfoItem = await this.priceService.findOneById(id);
        const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
        price = priceProduct;
        total_cost = quality * cost_location_go;
        total = priceProduct * quality + total_cost;

        if (priceInfoItem?.children && priceInfoItem?.children.length > 0) {
            for await (const item of priceInfoItem?.children) {
                if (quality >= item?.number) {
                    const priceProduct = item?.price ? item?.price : 0;
                    const priceItem = quality * priceProduct + total_cost;
                    if (priceItem < total && priceProduct != 0) {
                        total = priceItem;
                        price = priceProduct;
                    }
                }
            }
        }
        return {
            id: id,
            quality: quality,
            price: price,
            total: total,
            total_cost: total_cost,
            discount: discount,
        };
    }

    async getPriceService(id: IdMongodb, quality: number, type: string) {
        if (type == 'service') {
            let total = 0;
            let price = 0;
            let discount = 0;
            const priceInfoItem = await this.serviceService.findOneById(id);
            const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
            price = priceProduct;
            total = priceProduct * quality;
            return {
                id: id,
                name: priceInfoItem.content['en'].name,
                unit: priceInfoItem.content['en'].unit,
                type: type,
                quality: quality,
                price: price,
                total: total,
                discount: discount,
            };
        } else if (type == 'gift') {
            let total = 0;
            let price = 0;
            let discount = 0;
            const priceInfoItem = await this.gift_repository.findOneById(id);
            if (priceInfoItem) {
                const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
                price = priceProduct;
                discount = priceProduct * quality;
                return {
                    id: id,
                    type: type,
                    quality: quality,
                    price: price,
                    total: total,
                    discount: discount,
                };
            }
        } else {
            return {
                id: id,
                type: 'unknown',
                quality: quality,
                price: 0,
                total: 0,
                discount: 0,
            };
        }
    }

    async getIsFirstDeal(user) {
        const firstDeal = await this.main_repository.findOneByCondition({
            customer_id: user?._id
        })
        if (firstDeal) {
            return false;
        } else {
            return true;
        }
    }

    async updateIPNOrder(pay_data) {
        const code = pay_data.vpc_OrderInfo;
        const [orderId, addTransaction] = await Promise.all([
            this.main_repository.findOneByCondition({
                code,
            }),
            this.transactionService.addTransaction({
                vpc_OrderInfo: pay_data?.vpc_OrderInfo,
                data: pay_data,
                type: "onepay"
            })
        ])
        if (orderId && orderId?.status != 'success') {
            if (pay_data?.vpc_TokenNum && pay_data?.vpc_TokenExp) {
                this.walletService.createWallet(pay_data, orderId);
            }
            const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
            const lang = I18nContext.current().lang;
            const Kiss = Object.keys(pay_data).sort();

            let stringHashData: any = '';
            let urlRedirect = this.configService.get('PAY_URL') + '?';
            let pay_dataAZ: any = {};
            for await (const item of Kiss) {
                pay_dataAZ[item] = pay_data[item];
                if (
                    pay_data[item] != null &&
                    item != 'vpc_SecureHash' &&
                    (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')
                ) {
                    stringHashData += item + '=' + pay_data[item] + '&';
                }
            }
            stringHashData = stringHashData.slice(0, -1);
            const secureSecret = this.configService.get('PAY_SECURE_SECRET');
            const secretBinary = Buffer.from(secureSecret, 'hex');
            const vpc_SecureHash = createHmac('sha256', secretBinary)
                .update(stringHashData)
                .digest('hex');
            if (vpc_SecureHash.toUpperCase() == pay_data?.vpc_SecureHash) {
                if (pay_data?.vpc_TxnResponseCode == 0) {
                    // const [userInfo, infoTour] = await Promise.all([
                    //     this.user_repository.findOneById(orderId.customer_id),
                    //     this.tour_repository.findOneById(orderId.product_id)
                    // ])
                    // const comission = infoTour?.commission || 0;
                    // const paxOrder = orderId?.pax || 0;
                    // const comissionDeal = paxOrder * comission;
                    await this.main_repository.update(orderId._id, {
                        status: 'success',
                        // commission: comissionDeal,
                        // provider_code: userInfo?.provider_code ? userInfo?.provider_code : null,
                        data_pay: pay_data,
                    });
                    await this.rabbitMqService.addQueueExchanges("order", "order-mail", orderId._id)
                    return 'responsecode=1&desc=confirm-success';
                } else {
                    await this.main_repository.update(orderId._id, {
                        status: 'payfail',
                        data_pay: pay_data,
                    });
                    await this.rabbitMqService.addQueueExchanges("order", "order-mail", orderId._id)
                    return 'responsecode=1&desc=confirm-success';
                }

            } else {
                return 'responsecode=0&desc=confirm-fail';
            }
        } else if (orderId && orderId?.status == 'success') {
            return 'responsecode=1&desc=confirm-success';
        } else {
            return 'responsecode=0&desc=confirm-fail';
        }
    }

    async serviceGetPayData(type_pay, orderContent, lang): Promise<Order> {
        let pay_data: any = {
            vpc_Merchant: this.configService.get<string>('PAY_MERCHANT'),
            vpc_AccessCode: this.configService.get<string>('PAY_ACCESSCODE'),
            vpc_MerchTxnRef: Math.floor(Date.now() / 1000),
            vpc_OrderInfo: orderContent?.code,
            vpc_Amount: orderContent?.price?.total_convert_vn * 100,
            vpc_ReturnURL:
                this.configService.get<string>('PAY_RETURN') +
                orderContent.code +
                '/thank',
            vpc_Locale: lang == 'vn' ? 'vn' : 'en',
            vpc_Currency: 'VND',
            vpc_Version: 2,
            vpc_Command: 'pay',
            Title: 'One PAY',
            AgainLink: 'onepay.vn',
            vpc_Customer_Id: orderContent?.userId ? orderContent?.userId : 0
        };

        if (type_pay == "onepay") {
            pay_data.vpc_CreateToken = orderContent?.userId ? true : false
        } else if (type_pay == "APPLEPAY") {
            pay_data.vpc_CreateToken = orderContent?.userId ? true : false
            pay_data.vpc_CardList = type_pay
        } else {
            const checkWallet = await this.walletService.getOneWallet(type_pay);
            if (checkWallet?.vpc_TokenNum && checkWallet?.vpc_TokenExp) {
                pay_data.vpc_TokenNum = checkWallet?.vpc_TokenNum
                pay_data.vpc_TokenExp = checkWallet?.vpc_TokenExp
            }
        }
        const Kiss = Object.keys(pay_data).sort();
        let pay_dataAZ: any = {};
        let stringHashData: any = '';
        let urlRedirect = this.configService.get('PAY_URL') + '?';
        for await (const item of Kiss) {
            pay_dataAZ[item] = pay_data[item];
            urlRedirect +=
                encodeURIComponent(item) +
                '=' +
                encodeURIComponent(pay_data[item]) +
                '&';
            if (
                pay_data[item] != null &&
                (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')
            ) {
                stringHashData += item + '=' + pay_data[item] + '&';
            }
        }
        stringHashData = stringHashData.slice(0, -1);

        const secureSecret = this.configService.get('PAY_SECURE_SECRET');
        const secretBinary = Buffer.from(secureSecret, 'hex');
        const vpc_SecureHash = createHmac('sha256', secretBinary)
            .update(stringHashData)
            .digest('hex');
        urlRedirect += 'vpc_SecureHash=' + vpc_SecureHash.toUpperCase();
        const responsive = {
            ...orderContent,
            pay_type: 'webview',
            pay_data: pay_dataAZ,
            pay_redirect: urlRedirect,
            pay_data_securehash: vpc_SecureHash.toUpperCase(),
        };
        return responsive;
    }

    async updateThankOrder(code, pay_data, user, other) {
        const { res } = other
        const [orderId, addTransaction] = await Promise.all([
            this.main_repository.findOneByCondition({
                code,
            }),
            this.transactionService.addTransaction({
                vpc_OrderInfo: pay_data?.vpc_OrderInfo,
                data: pay_data,
                type: "onepay"
            })
        ])

        if (orderId
            && orderId?.status != 'success'
        ) {
            if (pay_data?.vpc_TokenNum && pay_data?.vpc_TokenExp) {
                this.walletService.createWallet(pay_data, orderId);
            }
            const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
            const lang = I18nContext.current().lang;
            const Kiss = Object.keys(pay_data).sort();

            let stringHashData: any = '';
            let urlRedirect = this.configService.get('PAY_URL') + '?';
            let pay_dataAZ: any = {};
            for await (const item of Kiss) {
                pay_dataAZ[item] = pay_data[item];
                if (
                    pay_data[item] != null &&
                    item != 'vpc_SecureHash' &&
                    (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')
                ) {
                    stringHashData += item + '=' + pay_data[item] + '&';
                }
            }
            stringHashData = stringHashData.slice(0, -1);
            const secureSecret = this.configService.get('PAY_SECURE_SECRET');
            const secretBinary = Buffer.from(secureSecret, 'hex');
            const vpc_SecureHash = createHmac('sha256', secretBinary)
                .update(stringHashData)
                .digest('hex');
            if (vpc_SecureHash.toUpperCase() == pay_data?.vpc_SecureHash) {
                if (pay_data?.vpc_TxnResponseCode == 0) {
                    await this.main_repository.update(orderId._id, {
                        status: 'success',
                        data_pay: pay_data,
                    });
                    await this.rabbitMqService.addQueueExchanges("order", "order-mail", orderId._id)
                    if (orderId?.callback) {
                        const urlCallback = orderId?.callback.replace("{orderId}", orderId.code)
                        return res.redirect(urlCallback);
                    }
                    return {
                        message: 'success',
                    };
                } else {
                    await this.main_repository.update(orderId._id, {
                        status: 'payfail',
                        data_pay: pay_data,
                    });
                    await this.rabbitMqService.addQueueExchanges("order", "order-mail", orderId._id)
                    if (orderId?.callback) {
                        const urlCallback = orderId?.callback.replace("{orderId}", orderId.code)
                        return res.redirect(urlCallback);
                    }
                    return {
                        message: 'payfail',
                    };
                }
            } else {
                throw new ForbiddenException();
            }
        } else if (orderId
            && orderId?.status == 'success') {
            if (orderId?.callback) {
                const urlCallback = orderId?.callback.replace("{orderId}", orderId.code)
                return res.redirect(urlCallback);
            }
            return {
                message: 'success',
            };
        } else if (orderId?.callback) {
            const urlCallback = orderId?.callback.replace("{orderId}", orderId.code)
            return res.redirect(urlCallback);
        } else {
            throw new NotFoundException();
        }
    }
}
