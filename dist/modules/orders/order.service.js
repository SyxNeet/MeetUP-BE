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
const order_entity_1 = require("./entities/order.entity");
const curency_service_1 = require("../curency/curency.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
const tour_service_service_1 = require("../tour-service/tour-service.service");
const tours_service_1 = require("../tours/tours.service");
const config_1 = require("@nestjs/config");
let OrderService = class OrderService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory, curency_service, tourPrice_service, tourService_service, tour_service, config_service) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
        this.curency_service = curency_service;
        this.tourPrice_service = tourPrice_service;
        this.tourService_service = tourService_service;
        this.tour_service = tour_service;
        this.config_service = config_service;
    }
    async createBy(idTour, create_dto, user) {
        const tour = await this.main_repository.create({
            ...create_dto,
            ...{
                author: user._id
            }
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
                customer_id: user._id
            }
        });
        return tour;
    }
    async serviceGetOne(id, user) {
        return this.main_repository.findOneById(id);
    }
    async serviceGetAll(user) {
        return this.main_repository.findAllNoCount({
            customer_id: user?._id
        });
    }
    async serviceGetInfo(orderContent, other) {
        const { curency, lang, default_lang } = other;
        let orderDetail = {
            ...orderContent
        };
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const tourInfo = await this.tour_service.findOne(orderDetail?.product_id);
        if (tourInfo) {
            orderDetail.info = tourInfo;
        }
        let line_item = [];
        if (orderDetail?.line_item && orderDetail?.line_item.length > 0) {
            for await (const item of orderDetail?.line_item) {
                const itemInfo = await this.tourPrice_service.findOneById(item?.id);
                let content_detail_lang = {};
                if (lang == default_lang) {
                    content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`) ? itemInfo?.content[`${lang}`] : {};
                }
                else {
                    content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`) ? itemInfo?.content[`${lang}`] : itemInfo?.content[`${default_lang}`];
                }
                line_item.push({
                    id: item?.id,
                    price: item?.price,
                    price_convert: item?.price * curency_setting?.transfer,
                    quality: item?.quality,
                    total: item?.total,
                    total_convert: item?.total * curency_setting?.transfer,
                    discount: 0,
                    name: content_detail_lang?.name
                });
            }
        }
        orderDetail.line_item = line_item;
        let extension = [];
        if (orderDetail?.extension && orderDetail?.extension.length > 0) {
            for await (const item of orderDetail?.extension) {
                const itemInfo = await this.tourService_service.findOneById(item?.id);
                let content_detail_lang = {};
                if (lang == default_lang) {
                    content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`) ? itemInfo?.content[`${lang}`] : {};
                }
                else {
                    content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`) ? itemInfo?.content[`${lang}`] : itemInfo?.content[`${default_lang}`];
                }
                extension.push({
                    id: item?.id,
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
        orderDetail.extension = extension;
        return orderDetail;
    }
    async serviceGetPayData(orderContent, other) {
        const { curency, lang, default_lang } = other;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        let pay_data = {
            vpc_Merchant: this.config_service.get("PAY_MERCHANT"),
            vpc_AccessCode: this.config_service.get("PAY_ACCESSCODE"),
            vpc_MerchTxnRef: new Date().getTime(),
            vpc_OrderInfo: orderContent?.code,
            vpc_Amount: orderContent?.price?.total_convert_vn,
            vpc_ReturnURL: this.config_service.get("PAY_RETURN"),
            vpc_Locale: "vn",
            vpc_Currency: "VND",
            vpc_Version: 2,
            vpc_Command: "pay",
            Title: "One PAY",
            AgainLink: "onepay.vn",
            vpc_SecureHash: "",
            user_data: {}
        };
        const vpc_SecureHash = "";
        const responsive = {
            ...orderContent,
            pay_type: "webview",
            pay_data: pay_data
        };
        return responsive;
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('OrderRepositoryInterface')),
    __metadata("design:paramtypes", [Object, casl_ability_factory_1.CaslAbilityFactory,
        curency_service_1.CurencyService,
        tour_price_service_1.TourPriceService,
        tour_service_service_1.TourServiceService,
        tours_service_1.ToursService,
        config_1.ConfigService])
], OrderService);
//# sourceMappingURL=order.service.js.map