import { CurencyService } from '@modules/curency/curency.service';
import { OrderService } from '@modules/orders/order.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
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
import { AppCreateOrderDto } from './dto/app-create-order.dto';
import { ReqUpdateOrderDto } from './dto/req.order.dto';
import { EStatusOrder } from '@modules/shared/enums/status.enum';

@Injectable()
export class AppOrderService {
    constructor(
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
        @Inject('OrderRepositoryInterface')
        private readonly main_repository: OrderRepositoryInterface,
        @Inject('GiftRepositoryInterface')
        private readonly gift_repository: GiftRepositoryInterface,
        private readonly configService: ConfigService,
        private readonly curency_service: CurencyService,
        private readonly order_service: OrderService,
        private readonly tourService: ToursService,
        private readonly commissionService: CommissionService,
        private readonly price_service: TourPriceService,
        private readonly service_service: TourServiceService,
        private readonly user_service: AppUserService,

    ) {
    }
    async createOrder(body: AppCreateOrderDto, user, other) {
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
        if (checkOrderDetail) {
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

                const curency_setting = await this.curency_service.serviceGetOne('vnd');
                orderDetail.line_item = line_item;
                orderDetail.extension = extension;
                orderDetail.price = {
                    total: total,
                    discount: discount,
                    total_cost: total_cost,
                    total_convert_vn: total * curency_setting.transfer,
                };
                const infoCreate = await this.order_service.serviceCreate(
                    orderDetail,
                    user,
                );

                // Update user neu user la firstOrder
                // isFirstOrder
                const serviceInfo = await this.order_service.serviceGetInfo(
                    { ...orderDetail, _id: infoCreate?._id },
                    {
                        lang: lang,
                        default_lang: default_lang,
                        curency,
                    },
                );

                const paxQuantity = body.line_item.reduce(
                    (sum, item) => sum + item.quality,
                    0,
                );
                await Promise.all([
                    this.commissionService.createCommission({
                        orderId: infoCreate?._id,
                        paxQuantity,
                        commission: checkProductId.commisison,
                        commissionFirstDeal: checkProductId.commisison_first_deal,
                    }),
                    this.user_service.updateFirstDeal(user)
                ])
                return this.order_service.serviceGetPayData(serviceInfo, lang);
            } else {
                throw new NotFoundException();
            }
        }

    }

    async updateOrder(id, body: ReqUpdateOrderDto, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const orderDetailJson = await this.main_repository.findOneById(id);
        const checkProductId = await this.tourService.findOne(orderDetailJson?.product_id);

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

            const curency_setting = await this.curency_service.serviceGetOne('vnd');
            orderDetail.line_item = line_item;
            orderDetail.extension = extension;
            orderDetail.price = {
                total: total,
                discount: discount,
                total_cost: total_cost,
                total_convert_vn: total * curency_setting.transfer,
            };
            const infoCreate = await this.main_repository.update(id, {
                ...orderDetail,
                customer_id: user._id,
            });

            // Update user neu user la firstOrder
            // isFirstOrder
            const serviceInfo = await this.order_service.serviceGetInfo(
                { ...orderDetail, _id: infoCreate?._id },
                {
                    lang: lang,
                    default_lang: default_lang,
                    curency,
                },
            );

            const paxQuantity = body.line_item.reduce(
                (sum, item) => sum + item.quality,
                0,
            );
            // await Promise.all([
            //     this.commissionService.createCommission({
            //         orderId: infoCreate?._id,
            //         paxQuantity,
            //         commission: checkProductId.commisison,
            //         commissionFirstDeal: checkProductId.commisison_first_deal,
            //     }),
            //     this.user_service.updateFirstDeal(user)
            // ])
            return this.order_service.serviceGetPayData(serviceInfo, lang);
        } else {
            throw new NotFoundException();
        }
    }

    async getOrder(id: IdMongodb, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;

        const orderDetail: any = await this.order_service.serviceGetOne(id, user);
        if (orderDetail) {
            const serviceInfo = await this.order_service.serviceGetInfo(
                orderDetail.toJSON(),
                {
                    ...other,
                    lang: lang,
                    default_lang: default_lang,
                },
            );

            return this.order_service.serviceGetPayData(serviceInfo, lang);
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
                const itemContent = await this.order_service.serviceGetInfo(item.toJSON(), {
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

        const priceInfoItem = await this.price_service.findOneById(id);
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
            const priceInfoItem = await this.service_service.findOneById(id);
            const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
            price = priceProduct;
            total = priceProduct * quality;
            return {
                id: id,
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
}
