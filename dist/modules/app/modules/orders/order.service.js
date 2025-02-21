"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppOrderService = void 0;
const curency_service_1 = require("../../../curency/curency.service");
const order_service_1 = require("../../../orders/order.service");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const uid_1 = require("uid");
const commission_service_1 = require("../../../commission/commission.service");
const tours_service_1 = require("../../../tours/tours.service");
const tour_service_service_1 = require("../../../tour-service/tour-service.service");
const tour_price_service_1 = require("../../../tour-prices/tour-price.service");
const user_service_1 = require("../users/user.service");
const status_enum_1 = require("../../../shared/enums/status.enum");
const wallet_service_1 = require("../wallets/wallet.service");
const transaction_service_1 = require("../transactions/transaction.service");
const crypto_1 = require("crypto");
const rabbitmq_service_1 = require("../../../rabbitmq/rabbitmq.service");
let AppOrderService = class AppOrderService {
    constructor(cacheService, main_repository, gift_repository, tour_repository, user_repository, configService, curencyService, orderService, tourService, commissionService, priceService, serviceService, userService, walletService, transactionService, rabbitMqService) {
        this.cacheService = cacheService;
        this.main_repository = main_repository;
        this.gift_repository = gift_repository;
        this.tour_repository = tour_repository;
        this.user_repository = user_repository;
        this.configService = configService;
        this.curencyService = curencyService;
        this.orderService = orderService;
        this.tourService = tourService;
        this.commissionService = commissionService;
        this.priceService = priceService;
        this.serviceService = serviceService;
        this.userService = userService;
        this.walletService = walletService;
        this.transactionService = transactionService;
        this.rabbitMqService = rabbitMqService;
    }
    async createOrder(body, user, other) {
        const { curency } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const checkOrderDetail = await this.main_repository.findOneByCondition({
            product_id: body?.product_id,
            customer_id: user?._id,
            status: status_enum_1.EStatusOrder.processing
        }, null, {
            sort: {
                updated_at: -1
            }
        });
        if (checkOrderDetail && body?.status !== status_enum_1.EStatusOrder.success) {
            return this.updateOrder(checkOrderDetail?._id, body, {
                curency, user
            });
        }
        else {
            let orderDetail = {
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
                status: body?.status === status_enum_1.EStatusOrder.success ? status_enum_1.EStatusOrder.success : status_enum_1.EStatusOrder.processing,
                code: (0, uid_1.uid)(10),
            };
            const checkProductId = await this.tourService.findOne(body?.product_id);
            if (checkProductId) {
                let total = 0;
                let total_cost = 0;
                let discount = body?.discount || 0;
                let line_item = [];
                let extension = [];
                let cost_location_go = 0;
                for await (const item_location_go of checkProductId?.location_go) {
                    if (item_location_go?.displayName === body?.pick_up) {
                        cost_location_go = item_location_go?.price || 0;
                        break;
                    }
                }
                const line_item_getPrice = body?.line_item.map((item) => this.getPrice(item?.id, item?.quality, cost_location_go));
                const line_item_getPriceService = body?.extension.map((item) => this.getPriceService(item?.id, item?.quality, item?.type));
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
                const paxQuantity = body.line_item.reduce((sum, item) => sum + item.quality, 0);
                orderDetail.pax = paxQuantity;
                orderDetail.total = total;
                const comission = checkProductId?.commission || 0;
                const comissionDeal = paxQuantity * comission;
                orderDetail.commission = comissionDeal;
                orderDetail.provider_code = user?.provider_code;
                orderDetail.vendorId = checkProductId?.vendorId;
                orderDetail.customer_id = user._id;
                const infoCreate = await this.orderService.serviceCreate(orderDetail);
                const serviceInfo = await this.orderService.serviceGetInfo({ ...orderDetail, _id: infoCreate?._id }, {
                    lang: lang,
                    default_lang: default_lang,
                    curency,
                    user
                });
                if (user?.isFirstOrder) {
                    await Promise.all([
                        this.userService.updateFirstDeal(user)
                    ]);
                }
                return this.serviceGetPayData(body?.type_pay, {
                    ...serviceInfo,
                    userId: user?._id
                }, lang);
            }
            else {
                throw new common_1.NotFoundException();
            }
        }
    }
    async createOrderWeb(body, other) {
        const { curency } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        let orderDetail = {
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
            status: status_enum_1.EStatusOrder.processing,
            code: (0, uid_1.uid)(10),
        };
        const checkProductId = await this.tourService.findOne(body?.product_id);
        if (checkProductId) {
            let total = 0;
            let total_cost = 0;
            let discount = 0;
            let line_item = [];
            let extension = [];
            let cost_location_go = 0;
            for await (const item_location_go of checkProductId?.location_go) {
                if (item_location_go?.displayName === body?.pick_up) {
                    cost_location_go = item_location_go?.price || 0;
                    break;
                }
            }
            const line_item_getPrice = body?.line_item.map((item) => this.getPrice(item?.id, item?.quality, cost_location_go));
            const line_item_getPriceService = body?.extension.map((item) => this.getPriceService(item?.id, item?.quality, item?.type));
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
            const paxQuantity = body.line_item.reduce((sum, item) => sum + item.quality, 0);
            orderDetail.pax = paxQuantity;
            orderDetail.total = total;
            const comission = checkProductId?.commission || 0;
            const comissionDeal = paxQuantity * comission;
            orderDetail.commission = comissionDeal;
            orderDetail.vendorId = checkProductId?.vendorId;
            const infoCreate = await this.orderService.serviceCreate(orderDetail);
            const serviceInfo = await this.orderService.serviceGetInfo({ ...orderDetail, _id: infoCreate?._id }, {
                lang: lang,
                default_lang: default_lang,
                curency
            });
            return this.serviceGetPayData(body?.type_pay, {
                ...serviceInfo
            }, lang);
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async updateOrder(id, body, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const orderDetailJson = await this.main_repository.findOneById(id);
        const checkProductId = await this.tourService.findOne(orderDetailJson?.product_id);
        if (checkProductId) {
            let orderDetail = {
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
                status: status_enum_1.EStatusOrder.processing,
                code: (0, uid_1.uid)(10),
            };
            let total = 0;
            let total_cost = 0;
            let discount = 0;
            let line_item = [];
            let extension = [];
            let cost_location_go = 0;
            for await (const item_location_go of checkProductId?.location_go) {
                if (item_location_go?.displayName === body?.pick_up) {
                    cost_location_go = item_location_go?.price || 0;
                }
            }
            const line_item_getPrice = body?.line_item.map((item) => this.getPrice(item?.id, item?.quality, cost_location_go));
            const line_item_getPriceService = body?.extension.map((item) => this.getPriceService(item?.id, item?.quality, item?.type));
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
            const paxQuantity = body.line_item.reduce((sum, item) => sum + item.quality, 0);
            orderDetail.total = total;
            orderDetail.pax = paxQuantity;
            const comission = checkProductId?.commission || 0;
            const comissionDeal = paxQuantity * comission;
            orderDetail.commission = comissionDeal;
            orderDetail.provider_code = user?.provider_code;
            orderDetail.vendorId = checkProductId?.vendorId;
            const infoCreate = await this.main_repository.update(id, {
                ...orderDetail,
                customer_id: user._id,
            });
            const serviceInfo = await this.orderService.serviceGetInfo({ ...orderDetail, _id: infoCreate?._id }, {
                lang: lang,
                default_lang: default_lang,
                curency,
                user
            });
            return this.serviceGetPayData(body?.type_pay, {
                ...serviceInfo,
                userId: user?._id
            }, lang);
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async getOrder(id, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const orderDetail = await this.orderService.serviceGetOne(id, user);
        if (orderDetail) {
            const serviceInfo = await this.orderService.serviceGetInfo(orderDetail.toJSON(), {
                ...other,
                lang: lang,
                default_lang: default_lang,
                user
            });
            return this.serviceGetPayData(orderDetail?.type_pay, serviceInfo, lang);
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async getOrderWeb(code, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const orderDetail = await this.orderService.serviceGetOneByCode(code);
        if (orderDetail) {
            const serviceInfo = await this.orderService.serviceGetInfo(orderDetail.toJSON(), {
                ...other,
                lang: lang,
                default_lang: default_lang
            });
            return this.serviceGetPayData(orderDetail?.type_pay, serviceInfo, lang);
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async getAllOrder(query, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let options = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
            sort: {
                updated_at: -1,
            }
        };
        const orderList = await this.main_repository.findAll({
            customer_id: user?._id
        }, null, options);
        if (orderList) {
            let dataItems = [];
            for (let index = 0; index < orderList.items.length; index++) {
                const item = orderList.items[index];
                const itemContent = await this.orderService.serviceGetInfo(item.toJSON(), {
                    ...other,
                    lang: lang,
                    default_lang: default_lang,
                });
                dataItems.push(itemContent);
            }
            return {
                count: orderList?.count,
                items: dataItems
            };
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async getPrice(id, quality, cost_location_go) {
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
    async getPriceService(id, quality, type) {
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
        }
        else if (type == 'gift') {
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
        }
        else {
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
        });
        if (firstDeal) {
            return false;
        }
        else {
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
        ]);
        if (orderId && orderId?.status != 'success') {
            if (pay_data?.vpc_TokenNum && pay_data?.vpc_TokenExp) {
                this.walletService.createWallet(pay_data, orderId);
            }
            const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const Kiss = Object.keys(pay_data).sort();
            let stringHashData = '';
            let urlRedirect = this.configService.get('PAY_URL') + '?';
            let pay_dataAZ = {};
            for await (const item of Kiss) {
                pay_dataAZ[item] = pay_data[item];
                if (pay_data[item] != null &&
                    item != 'vpc_SecureHash' &&
                    (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')) {
                    stringHashData += item + '=' + pay_data[item] + '&';
                }
            }
            stringHashData = stringHashData.slice(0, -1);
            const secureSecret = this.configService.get('PAY_SECURE_SECRET');
            const secretBinary = Buffer.from(secureSecret, 'hex');
            const vpc_SecureHash = (0, crypto_1.createHmac)('sha256', secretBinary)
                .update(stringHashData)
                .digest('hex');
            if (vpc_SecureHash.toUpperCase() == pay_data?.vpc_SecureHash) {
                if (pay_data?.vpc_TxnResponseCode == 0) {
                    await this.main_repository.update(orderId._id, {
                        status: 'success',
                        data_pay: pay_data,
                    });
                    await this.rabbitMqService.addQueueExchanges("order", "order-mail", orderId._id);
                    return 'responsecode=1&desc=confirm-success';
                }
                else {
                    await this.main_repository.update(orderId._id, {
                        status: 'payfail',
                        data_pay: pay_data,
                    });
                    await this.rabbitMqService.addQueueExchanges("order", "order-mail", orderId._id);
                    return 'responsecode=1&desc=confirm-success';
                }
            }
            else {
                return 'responsecode=0&desc=confirm-fail';
            }
        }
        else {
            return 'responsecode=0&desc=confirm-fail';
        }
    }
    async serviceGetPayData(type_pay, orderContent, lang) {
        let pay_data = {
            vpc_Merchant: this.configService.get('PAY_MERCHANT'),
            vpc_AccessCode: this.configService.get('PAY_ACCESSCODE'),
            vpc_MerchTxnRef: Math.floor(Date.now() / 1000),
            vpc_OrderInfo: orderContent?.code,
            vpc_Amount: orderContent?.price?.total_convert_vn * 100,
            vpc_ReturnURL: this.configService.get('PAY_RETURN') +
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
            pay_data.vpc_CreateToken = orderContent?.userId ? true : false;
        }
        else if (type_pay == "APPLEPAY") {
            pay_data.vpc_CreateToken = orderContent?.userId ? true : false;
            pay_data.vpc_CardList = type_pay;
        }
        else {
            const checkWallet = await this.walletService.getOneWallet(type_pay);
            if (checkWallet?.vpc_TokenNum && checkWallet?.vpc_TokenExp) {
                pay_data.vpc_TokenNum = checkWallet?.vpc_TokenNum;
                pay_data.vpc_TokenExp = checkWallet?.vpc_TokenExp;
            }
        }
        const Kiss = Object.keys(pay_data).sort();
        let pay_dataAZ = {};
        let stringHashData = '';
        let urlRedirect = this.configService.get('PAY_URL') + '?';
        for await (const item of Kiss) {
            pay_dataAZ[item] = pay_data[item];
            urlRedirect +=
                encodeURIComponent(item) +
                    '=' +
                    encodeURIComponent(pay_data[item]) +
                    '&';
            if (pay_data[item] != null &&
                (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')) {
                stringHashData += item + '=' + pay_data[item] + '&';
            }
        }
        stringHashData = stringHashData.slice(0, -1);
        const secureSecret = this.configService.get('PAY_SECURE_SECRET');
        const secretBinary = Buffer.from(secureSecret, 'hex');
        const vpc_SecureHash = (0, crypto_1.createHmac)('sha256', secretBinary)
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
        const { res } = other;
        const [orderId, addTransaction] = await Promise.all([
            this.main_repository.findOneByCondition({
                code,
            }),
            this.transactionService.addTransaction({
                vpc_OrderInfo: pay_data?.vpc_OrderInfo,
                data: pay_data,
                type: "onepay"
            })
        ]);
        if (orderId
            && orderId?.status != 'success') {
            if (pay_data?.vpc_TokenNum && pay_data?.vpc_TokenExp) {
                this.walletService.createWallet(pay_data, orderId);
            }
            const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const Kiss = Object.keys(pay_data).sort();
            let stringHashData = '';
            let urlRedirect = this.configService.get('PAY_URL') + '?';
            let pay_dataAZ = {};
            for await (const item of Kiss) {
                pay_dataAZ[item] = pay_data[item];
                if (pay_data[item] != null &&
                    item != 'vpc_SecureHash' &&
                    (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')) {
                    stringHashData += item + '=' + pay_data[item] + '&';
                }
            }
            stringHashData = stringHashData.slice(0, -1);
            const secureSecret = this.configService.get('PAY_SECURE_SECRET');
            const secretBinary = Buffer.from(secureSecret, 'hex');
            const vpc_SecureHash = (0, crypto_1.createHmac)('sha256', secretBinary)
                .update(stringHashData)
                .digest('hex');
            if (vpc_SecureHash.toUpperCase() == pay_data?.vpc_SecureHash) {
                if (pay_data?.vpc_TxnResponseCode == 0) {
                    await this.main_repository.update(orderId._id, {
                        status: 'success',
                        data_pay: pay_data,
                    });
                    await this.rabbitMqService.addQueueExchanges("order", "order-mail", orderId._id);
                    if (orderId?.callback) {
                        const urlCallback = orderId?.callback.replace("{orderId}", orderId.code);
                        return res.redirect(urlCallback);
                    }
                    return {
                        message: 'success',
                    };
                }
                else {
                    await this.main_repository.update(orderId._id, {
                        status: 'payfail',
                        data_pay: pay_data,
                    });
                    await this.rabbitMqService.addQueueExchanges("order", "order-mail", orderId._id);
                    if (orderId?.callback) {
                        const urlCallback = orderId?.callback.replace("{orderId}", orderId.code);
                        return res.redirect(urlCallback);
                    }
                    return {
                        message: 'payfail',
                    };
                }
            }
            else {
                throw new common_1.ForbiddenException();
            }
        }
        else if (orderId
            && orderId?.status == 'success') {
            if (orderId?.callback) {
                const urlCallback = orderId?.callback.replace("{orderId}", orderId.code);
                return res.redirect(urlCallback);
            }
            return {
                message: 'success',
            };
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
};
exports.AppOrderService = AppOrderService;
exports.AppOrderService = AppOrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __param(1, (0, common_1.Inject)('OrderRepositoryInterface')),
    __param(2, (0, common_1.Inject)('GiftRepositoryInterface')),
    __param(3, (0, common_1.Inject)('TourRepositoryInterface')),
    __param(4, (0, common_1.Inject)('UserRepositoryInterface')),
    __param(13, (0, common_1.Inject)((0, common_1.forwardRef)(() => wallet_service_1.AppWalletService))),
    __param(14, (0, common_1.Inject)((0, common_1.forwardRef)(() => transaction_service_1.AppTransactionService))),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, config_1.ConfigService,
        curency_service_1.CurencyService,
        order_service_1.OrderService,
        tours_service_1.ToursService,
        commission_service_1.CommissionService,
        tour_price_service_1.TourPriceService,
        tour_service_service_1.TourServiceService,
        user_service_1.AppUserService,
        wallet_service_1.AppWalletService,
        transaction_service_1.AppTransactionService,
        rabbitmq_service_1.RabbitMqService])
], AppOrderService);
//# sourceMappingURL=order.service.js.map