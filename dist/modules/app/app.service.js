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
exports.AppService = void 0;
const bookmark_service_1 = require("../bookmark/bookmark.service");
const curency_service_1 = require("../curency/curency.service");
const lang_service_1 = require("../langs/lang.service");
const order_service_1 = require("../orders/order.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
const tours_review_service_1 = require("../tour-reviews/tours-review.service");
const tour_schedule_service_1 = require("../tour-schedule/tour-schedule.service");
const tour_service_service_1 = require("../tour-service/tour-service.service");
const tours_service_1 = require("../tours/tours.service");
const weather_service_1 = require("../weathers/weather.service");
const axios_1 = require("@nestjs/axios");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const uid_1 = require("uid");
const commission_service_1 = require("../commission/commission.service");
let AppService = class AppService {
    constructor(main_repository, gift_repository, tourService, configService, schedule_service, price_service, review_service, service_service, curency_service, order_service, lang_service, weather_service, bookmark_service, httpService, cacheService, commissionService) {
        this.main_repository = main_repository;
        this.gift_repository = gift_repository;
        this.tourService = tourService;
        this.configService = configService;
        this.schedule_service = schedule_service;
        this.price_service = price_service;
        this.review_service = review_service;
        this.service_service = service_service;
        this.curency_service = curency_service;
        this.order_service = order_service;
        this.lang_service = lang_service;
        this.weather_service = weather_service;
        this.bookmark_service = bookmark_service;
        this.httpService = httpService;
        this.cacheService = cacheService;
        this.commissionService = commissionService;
    }
    async getAppConfig() {
        const [curency, langs] = await Promise.all([
            this.curency_service.getAll(),
            this.lang_service.getAll(),
        ]);
        return {
            in_review: false,
            curency: curency.map((item) => ({
                id: item?._id,
                slug: item?.slug,
                name: item?.name,
                is_default: item?.is_default,
                transfer: item?.transfer,
                buy: item?.buy,
                sell: item?.sell,
                icon: item?.icon,
                symbol: item?.symbol,
            })),
            langs: langs.map((item) => ({
                id: item?._id,
                slug: item?.slug,
                name: item?.name,
                icon: item?.icon,
                is_default: item?.is_default,
            })),
        };
    }
    async getHome() {
        let data = [
            {
                id: 'menu',
                title: '',
                type: 'menu',
                style: 'menu-horizontal',
                option: {
                    show: 5,
                },
                children: [
                    {
                        title: 'Translate',
                        router: 'translate',
                    },
                    {
                        title: 'Money transfer',
                        router: 'money_transfer',
                    },
                    {
                        title: 'Vietnam AI travel',
                        router: 'vietnam_ai_travel',
                    },
                    {
                        title: 'Meetup Camera',
                        router: 'meetup_camera',
                    },
                    {
                        title: 'Emergency contact',
                        router: 'emergency_contact',
                    },
                ],
            },
            {
                id: 'Recently-Viewed',
                title: 'Recently Viewed',
                type: 'travel-tour-recently-viewed',
                style: 'horizontal',
                options: {
                    limit: 6,
                },
            },
            {
                id: 'Location',
                title: 'Location',
                type: 'travel-tour-location',
                style: 'horizontal',
                options: {
                    limit: 5,
                },
            },
            {
                id: 'menu-travel',
                title: 'Activities',
                type: 'menu-travel',
                style: 'horizontal',
                children: [
                    {
                        id: '66482a90684a48719f0eec46',
                        title: 'Motorbike',
                    },
                    {
                        id: '66482a94684a48719f0eec47',
                        title: 'Trekking',
                    },
                    {
                        id: '66482aac684a48719f0eec48',
                        title: 'Paragliding',
                    },
                    {
                        id: '66482aaf684a48719f0eec49',
                        title: 'Surf',
                    },
                    {
                        id: '66482a4a684a48719f0eec45',
                        title: 'Diving',
                    },
                    {
                        id: '66482a42684a48719f0eec43',
                        title: 'Food',
                    },
                    {
                        id: '66482aca684a48719f0eec4a',
                        title: 'Nature',
                    },
                    {
                        id: '662f68a40952fc0c15589399',
                        title: 'Culture',
                    },
                ],
            },
            {
                id: '66482a46684a48719f0eec44',
                title: 'Best choice this month',
                type: 'travel-tour',
                style: 'slide',
                options: {
                    limit: 4,
                },
            },
            {
                id: '664c5bd3684a48719f0eec4c',
                title: 'Tour from Hanoi',
                type: 'travel-tour',
                style: 'horizontal',
                options: {
                    limit: 5,
                },
            },
            {
                id: '664c5bd7684a48719f0eec4d',
                title: 'Explore Hanoi',
                type: 'travel-tour',
                style: 'horizontal',
                options: {
                    limit: 5,
                },
            },
        ];
        return data;
    }
    async getHomeTour() {
        let data = [
            {
                id: 'travel-tour-location',
                title: 'Location',
                type: 'travel-tour-location',
                style: 'horizontal',
            },
            {
                id: '66482a46684a48719f0eec44',
                title: 'Best choice this month',
                type: 'travel-tour',
                style: 'slide',
            },
            {
                id: '662f68a40952fc0c15589399',
                title: 'Culture',
                type: 'travel-tour',
                style: 'horizontal',
            },
            {
                id: '66482a24684a48719f0eec42',
                title: 'Advantures',
                type: 'travel-tour',
                style: 'horizontal',
            },
            {
                id: '66482a42684a48719f0eec43',
                title: 'Food tour',
                type: 'travel-tour',
                style: 'horizontal',
            },
        ];
        return data;
    }
    async createOrder(body, user, other) {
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
            status: 'paying',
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
            const curency_setting = await this.curency_service.serviceGetOne('vnd');
            orderDetail.line_item = line_item;
            orderDetail.extension = extension;
            orderDetail.price = {
                total: total,
                discount: discount,
                total_cost: total_cost,
                total_convert_vn: total * curency_setting.transfer,
            };
            const infoCreate = await this.order_service.serviceCreate(orderDetail, user);
            const serviceInfo = await this.order_service.serviceGetInfo({ ...orderDetail, _id: infoCreate?._id }, {
                lang: lang,
                default_lang: default_lang,
                curency,
            });
            const paxQuantity = body.line_item.reduce((sum, item) => sum + item.quality, 0);
            await this.commissionService.createCommission({
                orderId: infoCreate?._id,
                paxQuantity,
                commission: checkProductId.commisison,
                commissionFirstDeal: checkProductId.commisison_first_deal,
            });
            return this.order_service.serviceGetPayData(serviceInfo, lang);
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
    async getPriceService(id, quality, type) {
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
    async getOrder(id, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const orderDetail = await this.order_service.serviceGetOne(id, user);
        if (orderDetail) {
            const serviceInfo = await this.order_service.serviceGetInfo(orderDetail.toJSON(), {
                ...other,
                lang: lang,
                default_lang: default_lang,
            });
            return this.order_service.serviceGetPayData(serviceInfo, lang);
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async getAllOrder(user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const orderList = await this.order_service.serviceGetAll(user);
        if (orderList) {
            return Promise.all(orderList.map((item) => this.order_service.serviceGetInfo(item.toJSON(), {
                ...other,
                lang: lang,
                default_lang: default_lang,
            })));
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __param(1, (0, common_1.Inject)('GiftRepositoryInterface')),
    __param(14, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, Object, tours_service_1.ToursService,
        config_1.ConfigService,
        tour_schedule_service_1.TourScheduleService,
        tour_price_service_1.TourPriceService,
        tours_review_service_1.ToursReviewService,
        tour_service_service_1.TourServiceService,
        curency_service_1.CurencyService,
        order_service_1.OrderService,
        lang_service_1.LangService,
        weather_service_1.ToursWeatherService,
        bookmark_service_1.BookmarkService,
        axios_1.HttpService, Object, commission_service_1.CommissionService])
], AppService);
//# sourceMappingURL=app.service.js.map