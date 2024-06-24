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
const res_search_dto_1 = require("./dto/res.search.dto");
const res_tour_detai_dto_1 = require("./dto/res.tour-detai.dto");
let AppService = class AppService {
    constructor(main_repository, tourService, configService, schedule_service, price_service, review_service, service_service, curency_service, order_service, lang_service, weather_service, bookmark_service, httpService, cacheService) {
        this.main_repository = main_repository;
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
    }
    async getAppConfig() {
        const [curency, langs] = await Promise.all([
            this.curency_service.getAll(),
            this.lang_service.getAll()
        ]);
        return {
            in_review: false,
            curency: curency.map(item => ({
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
            langs: langs.map(item => ({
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
                title: "",
                type: 'menu',
                style: 'menu-horizontal',
                option: {
                    "show": 5
                },
                children: [
                    {
                        title: "Translate",
                        router: "translate"
                    },
                    {
                        title: "Money transfer",
                        router: "money_transfer"
                    },
                    {
                        title: "Vietnam AI travel",
                        router: "vietnam_ai_travel"
                    },
                    {
                        title: "Meetup Camera",
                        router: "meetup_camera"
                    },
                    {
                        title: "Emergency contact",
                        router: "emergency_contact"
                    }
                ]
            },
            {
                id: "Recently Viewed",
                title: "Recently Viewed",
                type: 'travel-tour-recently-viewed',
                style: "horizontal",
                options: {
                    limit: 6
                }
            },
            {
                id: "Location",
                title: "Location",
                "type": "travel-tour-location",
                "style": "horizontal",
                options: {
                    limit: 5
                }
            },
            {
                id: "menu-travel",
                title: "Activities",
                type: 'menu-travel',
                style: 'horizontal',
                children: [
                    {
                        id: "66482a90684a48719f0eec46",
                        title: "Motorbike"
                    },
                    {
                        id: "66482a94684a48719f0eec47",
                        title: "Trekking"
                    },
                    {
                        id: "66482aac684a48719f0eec48",
                        title: "Paragliding"
                    },
                    {
                        id: "66482aaf684a48719f0eec49",
                        title: "Surf"
                    },
                    {
                        id: "66482a4a684a48719f0eec45",
                        title: "Diving"
                    },
                    {
                        id: "66482a42684a48719f0eec43",
                        title: "Food"
                    },
                    {
                        id: "66482aca684a48719f0eec4a",
                        title: "Nature"
                    },
                    {
                        id: "662f68a40952fc0c15589399",
                        title: "Culture"
                    }
                ]
            },
            {
                id: "66482a46684a48719f0eec44",
                title: "Best choice this month",
                "type": "travel-tour",
                "style": "slide",
                options: {
                    limit: 4
                }
            },
            {
                id: "664c5bd3684a48719f0eec4c",
                title: "Tour from Hanoi",
                "type": "travel-tour",
                "style": "horizontal",
                options: {
                    limit: 5
                }
            },
            {
                id: "664c5bd7684a48719f0eec4d",
                title: "Explore Hanoi",
                "type": "travel-tour",
                "style": "horizontal",
                options: {
                    limit: 5
                }
            }
        ];
        return data;
    }
    async getHomeTour() {
        let data = [
            {
                id: 'travel-tour-location',
                title: "Location",
                type: 'travel-tour-location',
                style: 'horizontal',
            },
            {
                id: "66482a46684a48719f0eec44",
                title: "Best choice this month",
                type: 'travel-tour',
                style: "slide",
            },
            {
                id: "662f68a40952fc0c15589399",
                title: "Culture",
                type: 'travel-tour',
                style: 'horizontal',
            },
            {
                id: "66482a24684a48719f0eec42",
                title: "Advantures",
                type: 'travel-tour',
                style: 'horizontal',
            },
            {
                id: "66482a42684a48719f0eec43",
                title: "Food tour",
                type: 'travel-tour',
                style: 'horizontal',
            }
        ];
        return data;
    }
    async getTourByTravelTour(id, body, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, type, ...filter } = body;
        let reSearch = {
            is_active: true
        };
        let options = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        };
        if (type === "travel-tour") {
            reSearch.travel_type = id;
        }
        else {
            options.sort = {
                updated_at: -1
            };
        }
        const data = await this.main_repository.findAll(reSearch, null, options);
        let dataItems = [];
        for (let index = 0; index < data.items.length; index++) {
            const item = data.items[index];
            const [weatherData, listPrice, bookmark] = await Promise.all([
                this.weather_service.getTourWeatherById(item?._id),
                this.price_service.findByLangAndTourId(item?._id),
                this.bookmark_service.serviceCheckBookmark(item?._id, user)
            ]);
            let minPrice = 0;
            for await (const item of listPrice) {
                if (item?.price < minPrice || minPrice == 0) {
                    minPrice = item?.price;
                }
            }
            dataItems.push(new res_search_dto_1.ResTourByTravelType(item, lang, default_lang, {
                weather: weatherData,
                curency: curency_setting,
                price: minPrice,
                bookmark
            }));
        }
        return {
            type: type,
            count: data.count,
            items: dataItems,
        };
    }
    async getTourRelatedById(id, body, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { limit } = body;
        const page = '1';
        let reSearch = {
            is_active: true
        };
        let options = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        };
        options.sort = {
            updated_at: -1
        };
        const data = await this.main_repository.findAll(reSearch, null, options);
        let dataItems = [];
        for (let index = 0; index < data.items.length; index++) {
            const item = data.items[index];
            const [weatherData, listPrice, bookmark] = await Promise.all([
                this.weather_service.getTourWeatherById(item?._id),
                this.price_service.findByLangAndTourId(item?._id),
                this.bookmark_service.serviceCheckBookmark(item?._id, user)
            ]);
            let minPrice = 0;
            for await (const item of listPrice) {
                if (item?.price < minPrice || minPrice == 0) {
                    minPrice = item?.price;
                }
            }
            dataItems.push(new res_search_dto_1.ResTourByTravelType(item, lang, default_lang, {
                weather: weatherData, curency: curency_setting,
                price: minPrice,
                bookmark
            }));
        }
        return {
            count: data.count,
            items: dataItems,
        };
    }
    async getTourCalendarById(id, body) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { limit } = body;
        const page = '1';
        return {
            data: [
                "02-06-2024"
            ]
        };
    }
    async getTourById(id, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id);
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const [schedule_beforce, price_before, service_before, weather, bookmark,] = await Promise.all([
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
            this.service_service.findByLangAndTourId(id),
            this.weather_service.getTourWeatherById(id),
            this.bookmark_service.serviceCheckBookmark(id, user)
        ]);
        return new res_tour_detai_dto_1.ResTourById(data, lang, default_lang, {
            schedule_beforce,
            price_before,
            service_before,
            curency: curency_setting,
            weather,
            bookmark
        });
    }
    async getTourReviewByIdOverview(id, options) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        return this.review_service.findOverviewByTourId(id, options);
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
            status: "paying",
            code: (0, uid_1.uid)(10),
        };
        const checkProductId = await this.tourService.findOne(body?.product_id);
        if (checkProductId) {
            let total = 0;
            let discount = 0;
            let line_item = [];
            let extension = [];
            const line_item_getPrice = body?.line_item.map(item => this.getPrice(item?.id, item?.quality));
            const line_item_getPriceService = body?.extension.map(item => this.getPriceService(item?.id, item?.quality));
            for await (const item of line_item_getPrice) {
                total += item.total;
                line_item.push(item);
            }
            for await (const item of line_item_getPriceService) {
                total += item.total;
                extension.push(item);
            }
            const curency_setting = await this.curency_service.serviceGetOne("vnd");
            orderDetail.line_item = line_item;
            orderDetail.extension = extension;
            orderDetail.price = {
                total: total,
                discount: discount,
                total_convert_vn: total * curency_setting.transfer
            };
            this.order_service.serviceCreate(orderDetail, user);
            const serviceInfo = await this.order_service.serviceGetInfo(orderDetail, {
                lang: lang,
                default_lang: default_lang,
                curency
            });
            return this.order_service.serviceGetPayData(serviceInfo);
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async getPrice(id, quality) {
        let total = 0;
        let price = 0;
        let discount = 0;
        const priceInfoItem = await this.price_service.findOneById(id);
        const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
        price = priceProduct;
        total = priceProduct * quality;
        if (priceInfoItem?.children && priceInfoItem?.children.length > 0) {
            for await (const item of priceInfoItem?.children) {
                if (quality >= item?.number) {
                    const priceProduct = item?.price ? item?.price : 0;
                    const priceItem = quality * priceProduct;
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
            discount: discount,
        };
    }
    async getPriceService(id, quality) {
        let total = 0;
        let price = 0;
        let discount = 0;
        const priceInfoItem = await this.service_service.findOneById(id);
        const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
        price = priceProduct;
        total = priceProduct * quality;
        return {
            id: id,
            quality: quality,
            price: price,
            total: total,
            discount: discount,
        };
    }
    async getOrder(id, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const orderDetail = await this.order_service.serviceGetOne(id, user);
        if (orderDetail) {
            const serviceInfo = await this.order_service.serviceGetInfo(orderDetail.toJSON(), {
                ...other,
                lang: lang,
                default_lang: default_lang
            });
            return this.order_service.serviceGetPayData(serviceInfo);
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
                default_lang: default_lang
            })));
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async serviceGetLocation(query, user) {
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __param(13, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, tours_service_1.ToursService,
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
        axios_1.HttpService, Object])
], AppService);
//# sourceMappingURL=app.service.js.map