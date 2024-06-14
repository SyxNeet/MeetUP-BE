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
const curency_service_1 = require("../curency/curency.service");
const lang_service_1 = require("../langs/lang.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
const tours_review_service_1 = require("../tour-reviews/tours-review.service");
const tour_schedule_service_1 = require("../tour-schedule/tour-schedule.service");
const tour_service_service_1 = require("../tour-service/tour-service.service");
const tours_service_1 = require("../tours/tours.service");
const axios_1 = require("@nestjs/axios");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const res_search_dto_1 = require("./dto/res.search.dto");
const res_tour_detai_dto_1 = require("./dto/res.tour-detai.dto");
const order_service_1 = require("../orders/order.service");
const uid_1 = require("uid");
let AppService = class AppService {
    constructor(main_repository, tourService, configService, schedule_service, price_service, review_service, service_service, curency_service, order_service, lang_service, httpService, cacheService) {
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
        this.httpService = httpService;
        this.cacheService = cacheService;
    }
    async getAppConfig() {
        const [curency, langs] = await Promise.all([
            await this.curency_service.getAll(),
            await this.lang_service.getAll()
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
                type: 'travel-tour',
                style: "slide-1",
                options: {
                    limit: 6
                }
            },
            {
                id: "Location",
                title: "Location",
                type: 'travel-tour',
                style: "slide-2",
                options: {
                    limit: 5
                }
            },
            {
                id: "Location",
                title: "Location",
                type: 'activities',
                style: "slide-2",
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
                type: 'travel-tour',
                style: "slide",
                options: {
                    limit: 4
                }
            },
            {
                id: "664c5bd3684a48719f0eec4c",
                title: "Tour from Hanoi",
                type: 'travel-tour',
                style: 'slide-3',
                options: {
                    limit: 5
                }
            },
            {
                id: "664c5bd7684a48719f0eec4d",
                title: "Explore Hanoi",
                type: 'travel-tour',
                style: 'slide-3',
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
        const { curency } = other;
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
            const [weatherData, listPrice] = await Promise.all([
                await this.getTourWeatherById(item?._id),
                await this.price_service.findByLangAndTourId(item?._id)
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
            }));
        }
        return {
            type: type,
            count: data.count,
            items: dataItems,
        };
    }
    async getTourRelatedById(id, body, other) {
        const { curency } = other;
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
            const [weatherData, listPrice] = await Promise.all([
                await this.getTourWeatherById(item?._id),
                await this.price_service.findByLangAndTourId(item?._id)
            ]);
            let minPrice = 0;
            for await (const item of listPrice) {
                if (item?.price < minPrice || minPrice == 0) {
                    minPrice = item?.price;
                }
            }
            dataItems.push(new res_search_dto_1.ResTourByTravelType(item, lang, default_lang, {
                weather: weatherData, curency: curency_setting,
                price: minPrice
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
        const { curency } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id);
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const [schedule_beforce, price_before, service_before, weather] = await Promise.all([
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
            this.service_service.findByLangAndTourId(id),
            this.getTourWeatherById(id)
        ]);
        return new res_tour_detai_dto_1.ResTourById(data, lang, default_lang, {
            schedule_beforce,
            price_before,
            service_before,
            curency: curency_setting,
            weather
        });
    }
    async getTourReviewByIdOverview(id, options) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        return this.review_service.findOverviewByTourId(id, options);
    }
    async getTourWeatherById(id) {
        const tourInfo = await this.tourService.findOne(id);
        if (tourInfo) {
            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0');
            var yyyy = today.getFullYear();
            const lat = tourInfo?.destination?.geometry?.location?.lat;
            const long = tourInfo?.destination?.geometry?.location?.lng;
            const weatherCache = await this.cacheService.get(`weather-${dd}${mm}${yyyy}-lat-${lat}-long-${long}`);
            if (weatherCache) {
                return weatherCache;
            }
            else {
                const { data } = await this.httpService.axiosRef.get(`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${long}&appid=${this.configService.get('Weather_Map_API_KEY')}&exclude=minutely,hourly&units=metric`);
                const current = data?.current ?? null;
                const daily = data?.daily ? data?.daily : [];
                if (current != null) {
                    const weatherData = {
                        current: {
                            temp: current?.temp,
                            icon: `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`
                        },
                        daily: daily.map((item) => ({
                            day: (new Date(item.dt * 1000)).getDay(),
                            min: item.temp.min,
                            max: item.temp.max,
                            icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`
                        }))
                    };
                    await this.cacheService.set(`weather-${dd}${mm}${yyyy}-lat-${lat}-long-${long}`, weatherData, 24 * 60 * 60 * 1000);
                    return weatherData;
                }
            }
        }
        return {
            current: {
                temp: 0,
                icon: 'https://openweathermap.org/img/wn/10d@2x.png'
            },
            daily: []
        };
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
            code: (0, uid_1.uid)(10)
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
            return this.order_service.serviceGetPayData(serviceInfo, {
                lang: lang,
                default_lang: default_lang,
                curency
            });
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
            return this.order_service.serviceGetInfo(orderDetail.toJSON(), {
                ...other,
                lang: lang,
                default_lang: default_lang
            });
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
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __param(11, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, tours_service_1.ToursService,
        config_1.ConfigService,
        tour_schedule_service_1.TourScheduleService,
        tour_price_service_1.TourPriceService,
        tours_review_service_1.ToursReviewService,
        tour_service_service_1.TourServiceService,
        curency_service_1.CurencyService,
        order_service_1.OrderService,
        lang_service_1.LangService,
        axios_1.HttpService, Object])
], AppService);
//# sourceMappingURL=app.service.js.map