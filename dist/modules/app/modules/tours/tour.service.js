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
exports.AppTourService = void 0;
const res_search_dto_1 = require("../../dto/res.search.dto");
const res_tour_detai_dto_1 = require("../../dto/res.tour-detai.dto");
const bookmark_service_1 = require("../../../bookmark/bookmark.service");
const curency_service_1 = require("../../../curency/curency.service");
const tour_price_service_1 = require("../../../tour-prices/tour-price.service");
const tours_review_service_1 = require("../../../tour-reviews/tours-review.service");
const tour_schedule_service_1 = require("../../../tour-schedule/tour-schedule.service");
const tour_service_service_1 = require("../../../tour-service/tour-service.service");
const tours_service_1 = require("../../../tours/tours.service");
const weather_service_1 = require("../../../weathers/weather.service");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const req_autocomplate_dto_1 = require("./dto/req.autocomplate.dto");
const google_map_service_1 = require("../../../google-map/google-map.service");
const req_filter_dto_1 = require("./dto/req.filter.dto");
const mongoose_1 = require("mongoose");
const tour_entity_1 = require("../../../shared/entities/tour.entity");
const image_dto_1 = require("../../../shared/dto/image.dto");
const res_gift_1 = require("../gifts/dto/res.gift");
const res_gift_dto_1 = require("./dto/res.gift.dto");
const order_service_1 = require("../orders/order.service");
const location_service_1 = require("../locations/location.service");
const mongoose_2 = require("@nestjs/mongoose");
const tour_content_entity_1 = require("../../../shared/entities/tour-content.entity");
const slugify_1 = require("slugify");
let AppTourService = class AppTourService {
    constructor(tourModel, tourContentModel, main_repository, travel_tour_repository, gift_repository, recentlViewed_repository, historySearch_repository, tourService, configService, schedule_service, price_service, review_service, service_service, curency_service, weather_service, bookmark_service, google_map_service, order_service, location_service, cacheService) {
        this.tourModel = tourModel;
        this.tourContentModel = tourContentModel;
        this.main_repository = main_repository;
        this.travel_tour_repository = travel_tour_repository;
        this.gift_repository = gift_repository;
        this.recentlViewed_repository = recentlViewed_repository;
        this.historySearch_repository = historySearch_repository;
        this.tourService = tourService;
        this.configService = configService;
        this.schedule_service = schedule_service;
        this.price_service = price_service;
        this.review_service = review_service;
        this.service_service = service_service;
        this.curency_service = curency_service;
        this.weather_service = weather_service;
        this.bookmark_service = bookmark_service;
        this.google_map_service = google_map_service;
        this.order_service = order_service;
        this.location_service = location_service;
        this.cacheService = cacheService;
    }
    async getTourSettingsFillter(query) {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var yyyy = today.getFullYear();
        const dataCache = await this.cacheService.get(query?.type === "Web" ? `TourSettingsFillter-${dd}${mm}${yyyy}-WEB` : `TourSettingsFillter-${dd}${mm}${yyyy}`);
        if (dataCache) {
            return dataCache;
        }
        else {
            const travelTour = await this.travel_tour_repository.findAll({});
            let travelType = query?.type !== "Web" ? [{
                    "id": "recently-viewed",
                    "name": "Recently Viewed",
                    "images": null
                }] : [];
            const data = {
                travelType: [
                    ...travelType,
                    ...travelTour.items.map(item => ({
                        id: item._id,
                        name: item.name,
                        images: item?.images ? new image_dto_1.ImageDtoType(item?.images) : null
                    })),
                ],
                duration: [
                    {
                        name: "All",
                        key: "all",
                        "symbol": "all"
                    },
                    {
                        name: "1 day",
                        key: "1",
                        "symbol": "="
                    },
                    {
                        name: "2 day",
                        key: "2",
                        "symbol": "="
                    },
                    {
                        name: "3 day",
                        key: "3",
                        "symbol": "="
                    },
                    {
                        name: "5 day",
                        key: "5",
                        "symbol": "="
                    },
                    {
                        name: ">5 day",
                        key: "5",
                        "symbol": ">"
                    },
                ],
                sort: [
                    {
                        name: "All",
                        key: "all",
                    },
                    {
                        name: "Low - High Price",
                        key: "price_asc",
                    },
                    {
                        name: "High - Low Price",
                        key: "price_desc",
                    },
                    {
                        name: "Low - High Rate",
                        key: "rate_asc",
                    },
                    {
                        name: "High - Low Rate",
                        key: "rate_desc",
                    },
                ]
            };
            await this.cacheService.set(query?.type === "Web" ? `TourSettingsFillter-${dd}${mm}${yyyy}-WEB` : `TourSettingsFillter-${dd}${mm}${yyyy}`, data, 24 * 60 * 60 * 1000);
            return data;
        }
    }
    async getTourFilter(query, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, keyword, sort, ...filter } = query;
        let reSearch = {
            is_active: true
        };
        let sortBy = {};
        switch (sort) {
            case req_filter_dto_1.ESort.All: {
                sortBy.updated_at = -1;
                break;
            }
            case req_filter_dto_1.ESort.Price_ASC: {
                sortBy.price = 1;
                break;
            }
            case req_filter_dto_1.ESort.Price_DESC: {
                sortBy.price = -1;
                break;
            }
            case req_filter_dto_1.ESort.Rate_ASC: {
                sortBy.rate = 1;
                break;
            }
            case req_filter_dto_1.ESort.Rate_DESC: {
                sortBy.rate = -1;
                break;
            }
        }
        let options = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
            sort: sortBy
        };
        switch (filter?.duration_symbol) {
            case req_filter_dto_1.ESumbol.Equal: {
                reSearch.numberOfDays = filter?.duration;
                break;
            }
            case req_filter_dto_1.ESumbol.High: {
                reSearch.numberOfDays = { $gt: filter?.duration };
                break;
            }
            case req_filter_dto_1.ESumbol.Low: {
                reSearch.numberOfDays = { $lt: filter?.duration };
                break;
            }
        }
        let dataItems = [];
        if (filter?.travel_type == "recently-viewed") {
            if (other?.user) {
                const recentlViewed = await this.recentlViewed_repository.findAll({
                    userId: user?._id,
                }, null, options);
                let dataItems = [];
                if (recentlViewed?.items) {
                    dataItems = recentlViewed.items.map(item => this.genContentForList(item.tourId, {
                        curency_setting,
                        lang,
                        user
                    }));
                }
                return {
                    count: recentlViewed.count,
                    items: await Promise.all(dataItems),
                };
            }
            else {
                return {
                    count: 0,
                    items: [],
                };
            }
        }
        else {
            if (query?.keyword) {
                if (other?.user) {
                    await this.historySearch_repository.create({
                        userId: user?._id,
                        searchText: keyword
                    });
                }
                const searchContext = {
                    keysearch: { $regex: new RegExp((0, slugify_1.default)(keyword.toLowerCase() || "", ""), 'i') },
                    lang,
                    deleted_at: null
                };
                const [data, count] = await Promise.all([
                    this.tourContentModel.find(searchContext, null, options).populate("tourId"),
                    this.tourContentModel.countDocuments(searchContext)
                ]);
                if (data) {
                    dataItems = data.map(item => this.genContentForList(item.tourId, {
                        curency_setting,
                        lang,
                        user,
                        content: {
                            name: item?.name,
                            content: item?.content
                        }
                    }));
                }
                return {
                    count: count,
                    items: await Promise.all(dataItems),
                };
            }
            else {
                if (filter?.travel_type != "all" && filter?.travel_type != "All") {
                    reSearch.travel_type = filter?.travel_type;
                }
                const data = await this.main_repository.findAll(reSearch, null, options);
                if (data?.items) {
                    dataItems = data.items.map(item => this.genContentForList(item, {
                        curency_setting,
                        lang,
                        user
                    }));
                }
                return {
                    count: data.count,
                    items: await Promise.all(dataItems),
                };
            }
        }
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
        if (type === "travel-tour-recently-viewed") {
            const recentlViewed = await this.recentlViewed_repository.findAll({
                userId: user?._id,
            }, null, {
                ...options,
                sort: {
                    timestamp: -1
                }
            });
            let dataItems = [];
            for (let index = 0; index < recentlViewed.items.length; index++) {
                const item = recentlViewed.items[index];
                const itemContent = await this.genContentForList(item?.tourId, {
                    curency_setting,
                    lang,
                    user
                });
                dataItems.push(itemContent);
            }
            return {
                type: type,
                count: recentlViewed.count,
                items: dataItems,
            };
        }
        else {
            if (type === "travel-tour") {
                reSearch.travel_type = id;
            }
            else if (type === "tour-by-location") {
                const locationInfo = await this.location_service.getLocationInfoById(id);
                if (locationInfo?.location?.coordinates) {
                    reSearch["destination.location"] = {
                        "latitude": locationInfo?.location?.coordinates[1],
                        "longitude": locationInfo?.location?.coordinates[0]
                    };
                }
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
                const itemContent = await this.genContentForList(item, {
                    curency_setting,
                    lang,
                    user
                });
                dataItems.push(itemContent);
            }
            return {
                type: type,
                count: data.count,
                items: dataItems,
            };
        }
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
            const itemContent = await this.genContentForList(item, {
                curency_setting,
                lang,
                user
            });
            dataItems.push(itemContent);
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
        const [schedule_beforce, price_before, service_before, weather, bookmark, checkIsFirstDeal, content] = await Promise.all([
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
            this.service_service.findByLangAndTourId(id),
            this.weather_service.getTourWeatherById(id),
            this.bookmark_service.serviceCheckBookmark(id, user),
            this.order_service.getIsFirstDeal(user),
            this.tourContentModel.findOne({
                tourId: data._id,
                lang: lang
            })
        ]);
        const recentlViewedCheck = await this.recentlViewed_repository.findOneByCondition({
            userId: user?._id,
            tourId: id
        });
        if (recentlViewedCheck) {
            await this.recentlViewed_repository.update(recentlViewedCheck?._id, {
                timestamp: Math.floor(Date.now() / 1000) | 0
            });
        }
        else {
            await this.recentlViewed_repository.create({
                userId: user?._id,
                tourId: id,
                timestamp: Math.floor(Date.now() / 1000) | 0
            });
        }
        return new res_tour_detai_dto_1.ResTourById(data, lang, default_lang, {
            schedule_beforce,
            price_before,
            service_before,
            curency: curency_setting,
            weather,
            bookmark,
            content,
            isFirstDeal: checkIsFirstDeal
        });
    }
    async getTourBySlug(slug, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const data = await this.tourModel.findOne({
            slug: slug
        });
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        if (!data) {
            throw new common_1.NotFoundException();
        }
        const id = data.id;
        const [schedule_beforce, price_before, service_before, weather, bookmark, checkIsFirstDeal, content] = await Promise.all([
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
            this.service_service.findByLangAndTourId(id),
            this.weather_service.getTourWeatherById(id),
            this.bookmark_service.serviceCheckBookmark(id, user),
            this.order_service.getIsFirstDeal(user),
            this.tourContentModel.findOne({
                tourId: data._id,
                lang: lang
            })
        ]);
        const recentlViewedCheck = await this.recentlViewed_repository.findOneByCondition({
            userId: user?._id,
            tourId: id
        });
        if (recentlViewedCheck) {
            await this.recentlViewed_repository.update(recentlViewedCheck?._id, {
                timestamp: Math.floor(Date.now() / 1000) | 0
            });
        }
        else {
            await this.recentlViewed_repository.create({
                userId: user?._id,
                tourId: id,
                timestamp: Math.floor(Date.now() / 1000) | 0
            });
        }
        return new res_tour_detai_dto_1.ResTourById(data, lang, default_lang, {
            schedule_beforce,
            price_before,
            service_before,
            curency: curency_setting,
            weather,
            bookmark,
            content,
            isFirstDeal: checkIsFirstDeal
        });
    }
    async getTourReviewByIdOverview(id, options) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        return this.review_service.findOverviewByTourId(id, options);
    }
    async getTourReviewByGoogle(id) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const tourInfo = await this.main_repository.findOneById(id);
        if (tourInfo?.google_map_url?.id) {
            return this.google_map_service.getReviewGoogleByPlaceId(tourInfo?.google_map_url?.id);
        }
        else {
            return new common_1.NotFoundException();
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
    async getTourGiftById(id, body, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, ...filter } = body;
        let reSearch = {
            tourId: id
        };
        let options = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
            sort: {
                updated_at: -1,
            }
        };
        const data = await this.gift_repository.findAll(reSearch, null, options);
        return {
            count: data.count,
            items: data.items.map(i => new res_gift_1.ResGiftByTourId(i, lang, default_lang, {
                curency: curency_setting,
            })),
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
    async getTourAutoComplate(body, other) {
        const { user, curency } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        if (body.type == req_autocomplate_dto_1.APP_TOUR_FILTER_SETTING.AUTOCOMPLATE_MODE) {
            const page = '1';
            const limit = '5';
            let reSearch = {
                is_active: true,
            };
            reSearch[`content.${lang}.name`] = {
                $regex: body.keyword, $options: 'i'
            };
            if (other?.user) {
                await this.historySearch_repository.create({
                    userId: user?._id,
                    searchText: body.keyword
                });
            }
            let options = {
                skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
                limit: parseInt(limit),
            };
            options.sort = {
                updated_at: -1
            };
            console.log('user', body.type);
            const [google_data, data] = await Promise.all([
                this.google_map_service.placesSearchText(body.keyword),
                this.main_repository.findAll(reSearch, null, options)
            ]);
            console.log('data', 1);
            let dataItems = [];
            for (let index = 0; index < data.items.length; index++) {
                const item = data.items[index];
                const itemContent = await this.genContentForList(item, {
                    curency_setting,
                    lang,
                    user: other?.user
                });
                dataItems.push(itemContent);
            }
            let dataMap = [];
            for (let index = 0; index < google_data.length; index++) {
                const item = google_data[index];
                const itemContent = await this.location_service.getLocationByIdMap(item?.id);
                dataMap.push({
                    ...item,
                    id: itemContent?._id
                });
            }
            return {
                location: dataMap,
                data_tour: dataItems
            };
        }
        else {
            const page = '1';
            const limit = '5';
            let reSearch = {
                is_active: true,
                travel_type: '66482a46684a48719f0eec44'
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
                const itemContent = await this.genContentForList(item, {
                    curency_setting,
                    lang,
                    user
                });
                dataItems.push(itemContent);
            }
            if (other?.user) {
                const dataSearch = await this.historySearch_repository.findAllNoCount({
                    userId: user?._id
                }, null, {
                    skip: 0,
                    limit: 5,
                    sort: {
                        created_at: -1
                    }
                });
                return {
                    history: dataSearch.length > 0 ? dataSearch.map(item => item?.searchText) : [],
                    data_tour: dataItems
                };
            }
            else {
                return {
                    history: [],
                    data_tour: dataItems
                };
            }
        }
    }
    async genContent(id, other) {
        const { curency, user } = other;
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id);
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        return this.genContentForList(data, {
            curency_setting,
            lang,
            user
        });
    }
    async genContentForList(item, { curency_setting, lang, user, content = null }) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const [weatherData, bookmark, listGift] = await Promise.all([
            this.weather_service.getTourWeatherByLocation(item?.destination?.location?.latitude, item?.destination?.location?.longitude),
            user ? this.bookmark_service.serviceCheckBookmark(item?._id, user) : false,
            this.gift_repository.findAllNoCount({
                tourId: item?._id
            })
        ]);
        return new res_search_dto_1.ResTourStyleList(item, lang, default_lang, {
            weather: weatherData,
            curency: curency_setting,
            price: item?.price,
            bookmark,
            content,
            gift: listGift ? listGift.map(item => new res_gift_dto_1.ResGiftInListTour(item, lang, default_lang)) : []
        });
    }
};
exports.AppTourService = AppTourService;
exports.AppTourService = AppTourService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(tour_entity_1.Tour.name)),
    __param(1, (0, mongoose_2.InjectModel)(tour_content_entity_1.TourContent.name)),
    __param(2, (0, common_1.Inject)('ToursRepositoryInterface')),
    __param(3, (0, common_1.Inject)('TravelTypeRepositoryInterface')),
    __param(4, (0, common_1.Inject)('GiftRepositoryInterface')),
    __param(5, (0, common_1.Inject)('RecentlViewedRepositoryInterface')),
    __param(6, (0, common_1.Inject)('HistorySearchRepositoryInterface')),
    __param(19, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [mongoose_1.Model,
        mongoose_1.Model, Object, Object, Object, Object, Object, tours_service_1.ToursService,
        config_1.ConfigService,
        tour_schedule_service_1.TourScheduleService,
        tour_price_service_1.TourPriceService,
        tours_review_service_1.ToursReviewService,
        tour_service_service_1.TourServiceService,
        curency_service_1.CurencyService,
        weather_service_1.ToursWeatherService,
        bookmark_service_1.BookmarkService,
        google_map_service_1.GoogleMapService,
        order_service_1.AppOrderService,
        location_service_1.AppLocationService, Object])
], AppTourService);
//# sourceMappingURL=tour.service.js.map