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
exports.OrderService = void 0;
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const common_1 = require("@nestjs/common");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const curency_service_1 = require("../curency/curency.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
const tour_service_service_1 = require("../tour-service/tour-service.service");
const tours_service_1 = require("../tours/tours.service");
const config_1 = require("@nestjs/config");
const crypto_1 = require("crypto");
const nestjs_i18n_1 = require("nestjs-i18n");
const image_dto_1 = require("../shared/dto/image.dto");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const dayjs = require("dayjs");
const order_entity_1 = require("../shared/entities/order.entity");
let OrderService = class OrderService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, gift_repository, caslAbilityFactory, curency_service, tourPrice_service, tourService_service, tour_service, config_service, orderModel) {
        super(main_repository);
        this.main_repository = main_repository;
        this.gift_repository = gift_repository;
        this.caslAbilityFactory = caslAbilityFactory;
        this.curency_service = curency_service;
        this.tourPrice_service = tourPrice_service;
        this.tourService_service = tourService_service;
        this.tour_service = tour_service;
        this.config_service = config_service;
        this.orderModel = orderModel;
    }
    async findAllOrder(query) {
        const { offset, limit, search, dateFrom, dateTo } = query;
        let to, from;
        if (!dateFrom && !!dateTo) {
            to = dateTo;
            from = dayjs(dateTo).startOf('month').format('YYYY-MM-DD');
        }
        if (!!dateFrom && !dateTo) {
            from = dateFrom;
            to = dayjs(dateFrom).endOf('month').format('YYYY-MM-DD');
        }
        if (!!dateFrom && !!dateTo) {
            to = dateTo;
            from = dateFrom;
        }
        const pipeline = [
            {
                $lookup: {
                    from: 'users',
                    localField: 'customer_id',
                    foreignField: '_id',
                    as: 'customer',
                },
            },
            {
                $unwind: {
                    path: '$customer',
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $lookup: {
                    from: 'tours',
                    localField: 'product_id',
                    foreignField: '_id',
                    as: 'tours',
                },
            },
            {
                $unwind: {
                    path: '$tours',
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $lookup: {
                    from: 'vendors',
                    localField: 'tours.vendorId',
                    foreignField: '_id',
                    as: 'vendors',
                },
            },
            {
                $unwind: {
                    path: '$vendors',
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $project: {
                    'customer.fullName': {
                        $concat: ['$customer.first_name', ' ', '$customer.last_name'],
                    },
                    'customer.email': '$customer.email',
                    'customer.phone': '$customer.phone',
                    pax: { $sum: '$line_item.quality' },
                    price: 1,
                    date: 1,
                    status: true,
                    created_at: 1,
                    vendors: 1,
                },
            },
            {
                $match: {
                    $or: [
                        { 'customer.fullName': { $regex: new RegExp(search, 'i') } },
                        { 'customer.email': { $regex: new RegExp(search, 'i') } },
                        { 'customer.phone': { $regex: new RegExp(search, 'i') } },
                    ],
                },
            },
        ];
        let pipelineData = [];
        let pipelineCount = [];
        if (from && to) {
            pipeline.push({
                $match: {
                    date: {
                        $gte: from,
                        $lte: to,
                    },
                },
            });
        }
        pipelineData = [
            ...pipeline,
            {
                $skip: (Number(offset) - 1) * Number(limit),
            },
            {
                $limit: Number(limit),
            },
        ];
        pipelineCount = [
            ...pipeline,
            {
                $count: 'total',
            },
        ];
        const [listOrder, count] = await Promise.all([
            this.orderModel.aggregate(pipelineData),
            this.orderModel.aggregate(pipelineCount),
        ]);
        return {
            count: count[0].total || 0,
            items: listOrder,
        };
    }
    async createBy(idTour, create_dto, user) {
        const tour = await this.main_repository.create({
            ...create_dto,
            ...{
                author: user._id,
            },
        });
        return tour;
    }
    async update_by(id, update_dto, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new order_entity_1.Order();
        }
        catch (error) {
            throw error;
        }
    }
    async delete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new order_entity_1.Order();
            return this.main_repository.softDelete(id);
        }
        catch (error) {
            throw error;
        }
    }
    async permanentlyDelete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new order_entity_1.Order();
            return this.main_repository.permanentlyDelete(id);
        }
        catch (error) {
            throw error;
        }
    }
    async findByLangAndTourId(idTour) {
        return await this.main_repository.findAllNoCount({
            tourId: idTour,
        });
    }
    async serviceCreate(create_dto, user) {
        const tour = await this.main_repository.create({
            ...create_dto,
            ...{
                customer_id: user._id,
            },
        });
        return tour;
    }
    async serviceGetOne(id, user) {
        return this.main_repository.findOneById(id);
    }
    async serviceGetAll(user) {
        return this.main_repository.findAllNoCount({
            customer_id: user?._id,
        });
    }
    async serviceGetInfo(orderContent, other) {
        const { curency, lang, default_lang } = other;
        let orderDetail = {
            ...orderContent,
        };
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const tourInfo = await this.tour_service.findOne(orderDetail?.product_id);
        if (tourInfo) {
            orderDetail.info = {
                ...tourInfo,
                images: tourInfo?.images ? tourInfo?.images.map((i) => new image_dto_1.ImageDtoType(i)) : [],
                provider: {
                    ...tourInfo?.vendorId,
                    website: tourInfo?.vendorId?.website
                        ? tourInfo?.vendorId?.website
                        : '',
                },
                vendorId: null,
            };
        }
        if (orderDetail?.price) {
            orderDetail.price = {
                ...orderDetail.price,
                total_convert: orderDetail?.price?.total * curency_setting?.transfer,
                discount_convert: orderDetail?.price?.discount * curency_setting?.transfer,
            };
        }
        orderDetail.symbol = curency_setting.symbol;
        let line_item = [];
        if (orderDetail?.line_item && orderDetail?.line_item.length > 0) {
            for await (const item of orderDetail?.line_item) {
                const itemInfo = await this.tourPrice_service.findOneById(item?.id);
                let content_detail_lang = {};
                if (lang == default_lang) {
                    content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                        ? itemInfo?.content[`${lang}`]
                        : {};
                }
                else {
                    content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                        ? itemInfo?.content[`${lang}`]
                        : itemInfo?.content[`${default_lang}`];
                }
                line_item.push({
                    id: item?.id,
                    price: item?.price,
                    price_convert: item?.price * curency_setting?.transfer,
                    quality: item?.quality,
                    total: item?.total,
                    total_convert: item?.total * curency_setting?.transfer,
                    total_cost: item?.total_cost ? item?.total_cost : 0,
                    total_cost_convert: (item?.total_cost ? item?.total_cost : 0) *
                        curency_setting?.transfer,
                    discount: 0,
                    name: content_detail_lang?.name,
                });
            }
        }
        orderDetail.line_item = line_item;
        let extension = [];
        if (orderDetail?.extension && orderDetail?.extension.length > 0) {
            for await (const item of orderDetail?.extension) {
                if (item?.style == 'gift') {
                    const itemInfo = await this.tourService_service.findOneById(item?.id);
                    let content_detail_lang = {};
                    if (lang == default_lang) {
                        content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                            ? itemInfo?.content[`${lang}`]
                            : {};
                    }
                    else {
                        content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                            ? itemInfo?.content[`${lang}`]
                            : itemInfo?.content[`${default_lang}`];
                    }
                    extension.push({
                        id: item?.id,
                        price: item?.price,
                        style: item?.type,
                        quality: item?.quality,
                        total: item?.total,
                        discount: 0,
                        name: content_detail_lang?.name,
                        unit: content_detail_lang?.unit,
                        price_convert: item?.price * curency_setting?.transfer,
                        total_convert: item?.total * curency_setting?.transfer,
                    });
                }
                else {
                    const itemInfo = await this.gift_repository.findOneById(item?.id);
                    let content_detail_lang = {};
                    if (lang == default_lang) {
                        content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                            ? itemInfo?.content[`${lang}`]
                            : {};
                    }
                    else {
                        content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                            ? itemInfo?.content[`${lang}`]
                            : itemInfo?.content[`${default_lang}`];
                    }
                    extension.push({
                        id: item?.id,
                        style: item?.type,
                        price: item?.price,
                        quality: item?.quality,
                        total: item?.total,
                        discount: 0,
                        name: content_detail_lang?.name,
                        unit: content_detail_lang?.unit,
                        price_convert: item?.price * curency_setting?.transfer,
                        total_convert: item?.total * curency_setting?.transfer,
                    });
                }
            }
        }
        orderDetail.extension = extension;
        return orderDetail;
    }
    async serviceGetPayData(orderContent, lang) {
        let pay_data = {
            vpc_Merchant: this.config_service.get('PAY_MERCHANT'),
            vpc_AccessCode: this.config_service.get('PAY_ACCESSCODE'),
            vpc_MerchTxnRef: Math.floor(Date.now() / 1000),
            vpc_OrderInfo: orderContent?.code,
            vpc_Amount: orderContent?.price?.total_convert_vn * 100,
            vpc_ReturnURL: this.config_service.get('PAY_RETURN') +
                orderContent.code +
                '/thank',
            vpc_Locale: lang == 'vn' ? 'vn' : 'en',
            vpc_Currency: 'VND',
            vpc_Version: 2,
            vpc_Command: 'pay',
            Title: 'One PAY',
            AgainLink: 'onepay.vn',
        };
        const Kiss = Object.keys(pay_data).sort();
        let pay_dataAZ = {};
        let stringHashData = '';
        let urlRedirect = 'https://mtf.onepay.vn/paygate/vpcpay.op?';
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
        const secureSecret = this.config_service.get('PAY_SECURE_SECRET');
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
        const orderId = await this.main_repository.findOneByCondition({
            code,
        });
        if (orderId && orderId?.status != 'success') {
            const default_lang = this.config_service.getOrThrow('FALLBACK_LANGUAGE');
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const Kiss = Object.keys(pay_data).sort();
            let stringHashData = '';
            let urlRedirect = 'https://mtf.onepay.vn/paygate/vpcpay.op?';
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
            const secureSecret = this.config_service.get('PAY_SECURE_SECRET');
            const secretBinary = Buffer.from(secureSecret, 'hex');
            const vpc_SecureHash = (0, crypto_1.createHmac)('sha256', secretBinary)
                .update(stringHashData)
                .digest('hex');
            if (vpc_SecureHash.toUpperCase() == pay_data?.vpc_SecureHash) {
                if (pay_data?.vpc_TxnResponseCode == 0) {
                    this.main_repository.update(orderId._id, {
                        status: 'success',
                        data_pay: pay_data,
                    });
                    return {
                        message: 'success',
                    };
                }
                else {
                    this.main_repository.update(orderId._id, {
                        status: 'payfail',
                        data_pay: pay_data,
                    });
                    return {
                        message: 'payfail',
                    };
                }
            }
            else {
                throw new common_1.ForbiddenException();
            }
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async updateIPNOrder(pay_data) {
        const code = pay_data.vpc_OrderInfo;
        const orderId = await this.main_repository.findOneByCondition({
            code,
        });
        if (orderId && orderId?.status != 'success') {
            const default_lang = this.config_service.getOrThrow('FALLBACK_LANGUAGE');
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const Kiss = Object.keys(pay_data).sort();
            let stringHashData = '';
            let urlRedirect = 'https://mtf.onepay.vn/paygate/vpcpay.op?';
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
            const secureSecret = this.config_service.get('PAY_SECURE_SECRET');
            const secretBinary = Buffer.from(secureSecret, 'hex');
            const vpc_SecureHash = (0, crypto_1.createHmac)('sha256', secretBinary)
                .update(stringHashData)
                .digest('hex');
            if (vpc_SecureHash.toUpperCase() == pay_data?.vpc_SecureHash) {
                if (pay_data?.vpc_TxnResponseCode == 0) {
                    this.main_repository.update(orderId._id, {
                        status: 'success',
                        data_pay: pay_data,
                    });
                    return 'responsecode=1&desc=confirm-success';
                }
                else {
                    this.main_repository.update(orderId._id, {
                        status: 'payfail',
                        data_pay: pay_data,
                    });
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
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('OrderRepositoryInterface')),
    __param(1, (0, common_1.Inject)('GiftRepositoryInterface')),
    __param(8, (0, mongoose_1.InjectModel)(order_entity_1.Order.name)),
    __metadata("design:paramtypes", [Object, Object, casl_ability_factory_1.CaslAbilityFactory,
        curency_service_1.CurencyService,
        tour_price_service_1.TourPriceService,
        tour_service_service_1.TourServiceService,
        tours_service_1.ToursService,
        config_1.ConfigService,
        mongoose_2.Model])
], OrderService);
//# sourceMappingURL=order.service.js.map