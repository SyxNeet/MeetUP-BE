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
const image_dto_1 = require("../../../shared/dto/image.dto");
const res_gift_1 = require("../gifts/dto/res.gift");
const res_gift_dto_1 = require("./dto/res.gift.dto");
const order_service_1 = require("../orders/order.service");
let AppTourService = class AppTourService {
    constructor(main_repository, travel_tour_repository, gift_repository, recentlViewed_repository, historySearch_repository, tourService, configService, schedule_service, price_service, review_service, service_service, curency_service, weather_service, bookmark_service, google_map_service, order_service, cacheService) {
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
        this.cacheService = cacheService;
    }
    async getTourSettingsFillter() {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var yyyy = today.getFullYear();
        const dataCache = await this.cacheService.get(`TourSettingsFillter-${dd}${mm}${yyyy}`);
        if (dataCache) {
            return dataCache;
        }
        else {
            const travelTour = await this.travel_tour_repository.findAll({});
            const data = {
                travelType: [
                    {
                        "id": "recently-viewed",
                        "name": "Recently Viewed",
                        "images": null
                    },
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
            await this.cacheService.set(`TourSettingsFillter-${dd}${mm}${yyyy}`, data, 24 * 60 * 60 * 1000);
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
            const recentlViewed = await this.recentlViewed_repository.findAll({
                userId: user?._id,
            }, null, options);
            let dataItems = [];
            for await (const item of recentlViewed.items) {
                const itemContent = await this.genContentForList(item?.tourId, {
                    curency_setting,
                    lang,
                    user
                });
                dataItems.push(itemContent);
            }
            return {
                count: recentlViewed.count,
                items: dataItems,
            };
        }
        else {
            if (filter?.travel_type) {
                if (filter?.travel_type != "all" && filter?.travel_type != "All") {
                    reSearch.travel_type = filter?.travel_type;
                }
            }
            else if (query?.keyword) {
                await this.historySearch_repository.create({
                    userId: user?._id,
                    searchText: keyword
                });
                reSearch[`content.${lang}.name`] = {
                    $regex: keyword, $options: 'i'
                };
            }
            const data = await this.main_repository.findAll(reSearch, null, options);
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
            for await (const item of recentlViewed.items) {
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
        const [schedule_beforce, price_before, service_before, weather, bookmark, checkIsFirstDeal] = await Promise.all([
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
            this.service_service.findByLangAndTourId(id),
            this.weather_service.getTourWeatherById(id),
            this.bookmark_service.serviceCheckBookmark(id, user),
            this.order_service.getIsFirstDeal(user)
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
    async getTourReviewByTripadvisor(id) {
        return [
            {
                "id": 959094997,
                "rating": 5,
                "title": "Beautiful SAPA - Mia & SST",
                "text": "It was a great and ever cherished trip to Sapa. Beautiful landscapes, hike around rice fields and great photographs!!!\n\nAll this was possible only thru Mia from SST travels, without which we couldn't have made it. Thanks, Mia and SST Travels.",
                "username": "567vijaykumarr",
                "publishedDate": "2024-07-11",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-11",
                "language": "en",
                "submissionDomain": "tripadvisor.in",
                "stayDate": "2024-07-31",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/567vijaykumarr",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e6/ea/default-avatar-2020-54.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r959094997-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958957942,
                "rating": 5,
                "title": "The best tour when in Sapa",
                "text": "Last minuted book this tour, and it was the best decision. Khu (our guide) was so informative throughout and gave us lots of information about the various villages we walked through. The views were incredible, and we even got to swim in a waterfall.",
                "username": "U6446FYhannahp",
                "publishedDate": "2024-07-10",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-11",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/U6446FYhannahp",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f1/79/default-avatar-2020-21.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958957942-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958957698,
                "rating": 5,
                "title": "Adventure in the rice fields",
                "text": "An amazing experience. Our tour guide Khu was awsome and always helpfull. Be prepared to get muddy in the trekings, but it is totally worth it.",
                "username": "W4783ETjuliaa",
                "publishedDate": "2024-07-10",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-11",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/W4783ETjuliaa",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e7/fe/default-avatar-2020-58.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958957698-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958957159,
                "rating": 5,
                "title": "Great Trekking Experience",
                "text": "A really good group tour experience! The views were amazing and our guide Mu was really great and very helpful. The hike was not too difficult but very muddy in places - definitely bring sturdy shoes!",
                "username": "fionajones2002",
                "publishedDate": "2024-07-10",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-11",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/fionajones2002",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e5/66/default-avatar-2020-53.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958957159-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958371078,
                "rating": 5,
                "title": "Highlight of my Vietnam trip!",
                "text": "The highlight of my Vietnam trip for sure! A great experience with Khu, as my guide. The views were so breathtaking, and I learned a lot about local and indigenous knowledge! We completed our hike through three different villages, and Khu was really helpful in explaining everything. I will be recommending it to everyone back a home! Thank you so much!",
                "username": "552corinnak",
                "publishedDate": "2024-07-07",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-07",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/552corinnak",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e6/ea/default-avatar-2020-54.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958371078-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958370896,
                "rating": 5,
                "title": "Great adventure beautiful sights",
                "text": "Great experience with out guide Khu beautiful tour beautiful mountains and everything great to see great workout too nice people great perspective .",
                "username": "Benjamin S",
                "publishedDate": "2024-07-07",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-07",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "profileUrl": "https://Profile/benjaminsO3240JO",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/eb/43/default-avatar-2020-11.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958370896-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958332570,
                "rating": 5,
                "title": "Sapa",
                "text": "Amazing views and opportunities for great memories and pictures. Our tour guide Vu was very informative and helped us trek safely.",
                "username": "roblY5138SO",
                "publishedDate": "2024-07-06",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-07",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/roblY5138SO",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e4/2d/default-avatar-2020-48.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958332570-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958332438,
                "rating": 5,
                "title": "Muddy but Fantastic",
                "text": "This was an amazing tour we had with our amazing local tour guide Vu who was able to tell us all about the local tribes and the rice as we trekked through rice fields and a bamboo forest to a waterfall. Warning it was very muddy but local women will help you down (and then you buy some stuff off them). Thank you Vu!",
                "username": "Z9775JGaimeec",
                "publishedDate": "2024-07-06",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-07",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/Z9775JGaimeec",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ec/a2/default-avatar-2020-3.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958332438-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958078572,
                "rating": 5,
                "title": "Great Adventure",
                "text": "We really enjoyed  trekking with our guide Zizi! She gave us different trail options so you don’t have to worry about weather or fitness levels:)\nWe learned sooo much about the local people and their culture from\nZizi. She took very good care of us and made sure that we arrived just a bit muddy but safe🫶 I would 100% do it again even during rainy season!",
                "username": "N5968KLhannahh",
                "publishedDate": "2024-07-05",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-05",
                "language": "en",
                "submissionDomain": "tripadvisor.com.sg",
                "stayDate": "2024-07-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/N5968KLhannahh",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ef/32/default-avatar-2020-12.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958078572-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958078134,
                "rating": 5,
                "title": "Very nice experience!",
                "text": "The scenery is beautiful and our tour guide zizi made sure that we arrived at the home stay safely even when some paths were muddy. She answered all our questions about the culture and the life in the villages and she made sure to adapt to our pace. I would definitely recommend this activity. You can see beautiful nature and very nice villages. Everything was organized very well. They brought our bags to the home stay, we got great food and the accommodation was nice too!",
                "username": "Hannahen1502",
                "publishedDate": "2024-07-05",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-05",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/Hannahen1502",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e2/e6/default-avatar-2020-45.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958078134-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958064202,
                "rating": 5,
                "title": "Mountain village experience",
                "text": "A highlight of our visit to Vietnam. Vu, our tour guide was so welcoming, kind and gently guided us through the mountain villages providing insight into the customs and culture. She speaks English fluently and is incredibly knowledgeable. I visited the mountains with my daughter and truly was an experience I will treasure for a lifetime. Thank you Vu.",
                "username": "Hilary I",
                "publishedDate": "2024-07-05",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-05",
                "language": "en",
                "submissionDomain": "tripadvisor.com.au",
                "profileUrl": "https://Profile/916hilaryi",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e4/ca/default-avatar-2020-51.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958064202-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 958045606,
                "rating": 5,
                "title": "Must experience in northern Vietnam!",
                "text": "We had a magnificent stay in Sapa with Vu as our incredible good quide. She speaks very good English and is very knowledeable about the area. We loved the visit to old town of Sapa, the hikings, the waterfalls,... great adventure i really can recommend !! Top, top\nTxs to Vu !!!",
                "username": "philip_vanlee",
                "publishedDate": "2024-07-04",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-05",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/philip_vanlee",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e3/1f/default-avatar-2020-46.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r958045606-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 957912638,
                "rating": 5,
                "title": "Wonderful time in SaPa mountains 💕",
                "text": "We had a very nice time with our guide Zizi! She explained a lot about the local tribes and plants. We saw three villages during our private tour with her and it was very interesting! Thank you so much 😊",
                "username": "Explorer61023392956",
                "publishedDate": "2024-07-03",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-04",
                "language": "en",
                "submissionDomain": "tripadvisor.nl",
                "stayDate": "2024-07-31",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/Explorer61023392956",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e2/e6/default-avatar-2020-45.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r957912638-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 957909160,
                "rating": 5,
                "title": "Amazing experience",
                "text": "Our guide May received us from our hotel and guided us to our homestay. The next day she took us to our trekk through the bamboo forest and water falls. My family had really fun and she made sure were safe and having fun. I would recommend her to be your guide when travelling Ta Van.",
                "username": "DexterH32",
                "publishedDate": "2024-07-03",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-04",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/DexterH32",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ee/db/default-avatar-2020-10.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r957909160-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 957766616,
                "rating": 5,
                "title": "Amazing",
                "text": "Would recommend this experience to anyone. Chang is amazing and knows everything about the area as she grew up here. Great sight seeing and amazing food full of friendly people.",
                "username": "bencR4945IH",
                "publishedDate": "2024-07-02",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-03",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/bencR4945IH",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ec/3d/default-avatar-2020-1.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r957766616-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 957766207,
                "rating": 5,
                "title": "Good trip very fun",
                "text": "Chang was an amazing tour guide, super friendly and very informative, I would recommend to a group or to solo travellers.",
                "username": "antonorou",
                "publishedDate": "2024-07-02",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-03",
                "language": "en",
                "submissionDomain": "tripadvisor.co.uk",
                "profileUrl": "https://Profile/antonorou",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f0/9f/default-avatar-2020-16.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r957766207-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 957766140,
                "rating": 5,
                "title": "Chang Was Amazing",
                "text": "Chang was amazing, nice, funny, friendly, caring, so on and so forth. \n\nCouldn’t recommend highly enough - ask for Chang. \n\nW.S",
                "username": "Willsharp9795",
                "publishedDate": "2024-07-02",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-03",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/Willsharp9795",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e8/5b/default-avatar-2020-61.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r957766140-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 957766027,
                "rating": 5,
                "title": "Lots of hiking and scenery",
                "text": "Chang was amazing and a very good guide, would 100% recommend to a friend.\n\nGood views \nGood vibes \nGood company \nGood guide.",
                "username": "604halr",
                "publishedDate": "2024-07-02",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-03",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/604halr",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ee/68/default-avatar-2020-9.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r957766027-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 957623652,
                "rating": 5,
                "title": "Amazing",
                "text": "The tour was very nice and amazing. I like the tour . The tourguide Vu did a good job. She is very dedicated to her job so professional. She explain everything to us about the culture and about ethic minorities living in sapa. She made my tour beyond my expectation. I like the landscape ricefield trek route everything. Sure I visit again sapa next year",
                "username": "466aniv",
                "publishedDate": "2024-07-01",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-02",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-07-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/466aniv",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ef/9c/default-avatar-2020-14.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r957623652-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 957623386,
                "rating": 5,
                "title": "Fun and tiring",
                "text": "Su was our guide, she was helpful and kind. However, some local ladies followed us through trekking to sell their stuff and we were 12 people trying to hike in the mud. The village is amazing and the food was really nice",
                "username": "GozdeH",
                "publishedDate": "2024-07-01",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-07-02",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "profileUrl": "https://Profile/GozdeH",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/05/5d/3c/e9/gozdeh.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r957623386-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 948176024,
                "rating": 5,
                "title": "Trekking Tour Sapa",
                "text": "Fantastic Trekking Tour in Sapa. Zizi was such a lovely Guide and told us so much about her village and the real live in vietnam. One of the most authentic experiences.",
                "username": "Peter L",
                "publishedDate": "2024-04-24",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-25",
                "language": "en",
                "submissionDomain": "tripadvisor.at",
                "profileUrl": "https://Profile/B607GNpeterl",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/df/2b/default-avatar-2020-39.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r948176024-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 948173182,
                "rating": 5,
                "title": "A must do with Mu!",
                "text": "Would 100% recommend the hikes through the rice fields in Sa Pa. Mu is an excellent guide and she goes at a pace to suit you. Walking through the stunning scenery with locals tagging on along the way is really an unforgettable experience. \n\nThe hosts at the homestay are amazing too. They’re so welcoming and you’ll feel like part of their family there. Group shots of “happy water” at dinner was a particular highlight!",
                "username": "nicolecQ1681EE",
                "publishedDate": "2024-04-24",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-25",
                "language": "en",
                "submissionDomain": "tripadvisor.co.uk",
                "stayDate": "2024-04-30",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/nicolecQ1681EE",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e8/24/default-avatar-2020-60.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r948173182-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 948116961,
                "rating": 5,
                "title": "Sapa trip",
                "text": "The whole trip was amazing. Our guide Mu was so nice and informative. She answered every question we asked of her in details and was really helpful when we had free time. The scenery was gorgeous, the people of Ta Van village were friendly and helpful. It was a really unique and awesome experience.",
                "username": "464k_ram",
                "publishedDate": "2024-04-24",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-24",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/464k_ram",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f0/9f/default-avatar-2020-16.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r948116961-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 948053680,
                "rating": 5,
                "title": "Amazing Experience",
                "text": "We did the 2 nights 1 night tour and we had an amazing tour guide called Vu! She was so lovely, helpful and gave us so much information about all the beautiful places we visited throughout the trekking experience. It was truly a one of a kind experience.",
                "username": "516angelikid",
                "publishedDate": "2024-04-23",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-24",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/516angelikid",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ee/68/default-avatar-2020-9.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r948053680-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 948053558,
                "rating": 5,
                "title": "One of a kind",
                "text": "Amazing experience. On the first day we trekked through 3 villages in sa pa which was approx 13km to get to the home stay. We stayed in very cute bungalows and everyone was so friendly. On the second day we hiked to through a bamboo forest and to a waterfall. Our tour guide Vu was so kind, knowledgeable, and helpful!",
                "username": "sophievM6791JK",
                "publishedDate": "2024-04-23",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-24",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/sophievM6791JK",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ea/b2/default-avatar-2020-69.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r948053558-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 948053424,
                "rating": 5,
                "title": "Lovely trekking tour!",
                "text": "Nice 2day1night trip to sapa. The views were amazing and our tour guide Vu was super friendly and told us a lot about the culture here.",
                "username": "viivie2022",
                "publishedDate": "2024-04-23",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-24",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/viivie2022",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f2/7a/default-avatar-2020-25.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r948053424-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 948052733,
                "rating": 5,
                "title": "Sapa",
                "text": "Our tour guide, Vu, was amazing! The views and the hike were stunning as were the accommodations. I would highly recommend this tour to anyone",
                "username": "connorr367",
                "publishedDate": "2024-04-23",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-24",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/connorr367",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e2/4a/default-avatar-2020-42.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r948052733-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947930233,
                "rating": 5,
                "title": "Beautiful scenery and relaxing location.",
                "text": "The tour was fabulous. Our tour guide, Mu, was very personable and very helpful. Sapa was definitely worth visiting and the locals were friendly.",
                "username": "R6635BVelizabethw",
                "publishedDate": "2024-04-22",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-23",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/R6635BVelizabethw",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f0/48/default-avatar-2020-15.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947930233-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947929833,
                "rating": 5,
                "title": "Best Trekking Experience",
                "text": "Wonderful tour of a beautiful part of the country. Our guide, Mu, was friendly and knowledgeable and took care of us like family.",
                "username": "425jenellep",
                "publishedDate": "2024-04-22",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-23",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/425jenellep",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/7c/01/default-avatar-2020-5.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947929833-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947929825,
                "rating": 5,
                "title": "Amazing Time",
                "text": "This was an amazing trip. Two fantastic treks. Great food and drink. \n\nOur guide Mu was incredible. She helped us get to know the culture, answered our questions, and kept us safe on the challenging parts of the treks.\n\nHighly recommend. Thanks to Mu!",
                "username": "frankpE7623HL",
                "publishedDate": "2024-04-22",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-23",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/frankpE7623HL",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e3/1f/default-avatar-2020-46.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947929825-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947786272,
                "rating": 5,
                "title": "Amazing scenery and culture, some tricky areas to trek through, but very rewarding!",
                "text": "Came to Hanoi for a solo trip and was amazed by this tour. Lots of nice scenery and culture to learn about, our guide was Su and she was very helpful, taught us lots about the different areas and village, and was happy to take pictures, and help other travellers through harder areas. Would definitely recommend doing!",
                "username": "Trail57597581063",
                "publishedDate": "2024-04-21",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-22",
                "language": "en",
                "submissionDomain": "tripadvisor.com.au",
                "profileUrl": "https://Profile/Trail57597581063",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/77/ae/default-avatar-2020-2.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947786272-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947514916,
                "rating": 5,
                "title": "Great tour around Sapa",
                "text": "Vu was our tour guide for the 2 days we were in Sapa. She was friendly, informative and could communicate well in English. \n\nWe trekked through Sapa town and various villages. The view was absolutely stunning throughout, although make sure to bring sunscreen on a hot day as the trek is 3 hours long both days without much shade.",
                "username": "jc7551",
                "publishedDate": "2024-04-19",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-20",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/jc7551",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/18/68/f0/a3/caption.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947514916-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947514832,
                "rating": 5,
                "title": "Lovely trip with Vu!",
                "text": "We had a super wonderful trip led by our guide Vu! She led our treks though beautiful and scenic Hmong villages, giving us super detailed history and descriptions of everything along the way. She also handled our stay with the Homestay, making sure we were always on schedule and happy. Vu was a fantastic guide, I super recommend her!!! ✨",
                "username": "henchmanjustin",
                "publishedDate": "2024-04-19",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-20",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "profileUrl": "https://Profile/henchmanjustin",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/25/e8/f2/2f/henchmanjustin.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947514832-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947456043,
                "rating": 4,
                "title": "Great guide but the tour was not according to the description",
                "text": "Zizi was a great guide, she was very nice and explained a lot of things to us. Also, I am pregant and she was very kind and careful along the hikes. \n\nThough, before we met Zizi, we had a problem with the tour operator, nobody came at the agreed place and nobody called us to announce the guide was not available. \nEven though we thought we were going to stay at a bungalow and meet a local family in a Sapa village, we were placed at a hotel in Sapa city and had no experience with locals, the thing we booked the tour for.\n\nMaybe other people had their dreamy local experience, but we were dissapointed about the tour; Zizi was the best part about it, we strongly recommend her.",
                "username": "Delia C",
                "publishedDate": "2024-04-19",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-19",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "profileUrl": "https://Profile/deliac590",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ee/68/default-avatar-2020-9.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947456043-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947393198,
                "rating": 5,
                "title": "Amazing tour in Sapa !",
                "text": "Great experience through Sapa and many tribes villages. Landscape are amazing there and you will be guide to nice view points to take memorable pictures.\nOur guide zizi was outstanding and really helpful and availaible to answer all our questions.\nThank you and see you soon in Sapa !",
                "username": "Pierre_Bnrd",
                "publishedDate": "2024-04-18",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-19",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/Pierre_Bnrd",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/de/0a/default-avatar-2020-35.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947393198-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947393135,
                "rating": 5,
                "title": "Great sapa trek",
                "text": "Had a really fun time trekking in Sapa with Zizi. She was friendly and knowledgeable and answered every question I had. The scenes were beautiful. The villages were interesting and it was lovely to interact with the locals and be up in the mountains and away from the city. Highly recommend doing the trek with a guide, as they add a lot of personal knowledge.",
                "username": "N8705FTlucyb",
                "publishedDate": "2024-04-18",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-19",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/N8705FTlucyb",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e2/11/default-avatar-2020-41.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947393135-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947050353,
                "rating": 5,
                "title": "Nice tre",
                "text": "Very nice experience in Sapa! It's very well organized and the team explains you all the steps and timing very clearly. \nThe places are amazing, less touristy than I expected, beatiful views.\nThere are indeed ladies who follow you during the walk trying to sell their products, but they are not pushy or disturbing at all.\nThe bungalow had a beatiful view, even though it wasn't the cleanest.\nThe walk itself is easy, except for a few part a bit more slippery, but still doable (in the dry season though)\nOur guide Mu was friendly and funny, always ready to answer our questions and share insights.\nI'd recommend!",
                "username": "Daydream27576727571",
                "publishedDate": "2024-04-17",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-17",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/Daydream27576727571",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ed/7b/default-avatar-2020-6.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947050353-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 947030777,
                "rating": 5,
                "title": "Stunning Sapa. Best guide",
                "text": "The success of these trips depends on how good your guide is and ours were the best!! Khu, with her energy, knowledge, care and friendliness made this an unforgettable experience for us. Khu, thank you !!",
                "username": "Danie P",
                "publishedDate": "2024-04-17",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-17",
                "language": "en",
                "submissionDomain": "tripadvisor.co.za",
                "profileUrl": "https://Profile/74daniep",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f0/d5/default-avatar-2020-17.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r947030777-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 946892864,
                "rating": 5,
                "title": "Great vibes, Zizi was fab!",
                "text": "Was better than I could have ever imagined! It was so chill and lovely zibes. Zizi was an incredible tour guide and was recommend to everyone! Super cool experience.",
                "username": "matthewkJ4867FM",
                "publishedDate": "2024-04-15",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-16",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/matthewkJ4867FM",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e4/a9/default-avatar-2020-50.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r946892864-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 946892727,
                "rating": 5,
                "title": "Sapa experience",
                "text": "Was a great experience with Xi Xi. The weather I was great as was the local hospitality. Would recommend to any adventurous family",
                "username": "K2920KZpaulh",
                "publishedDate": "2024-04-15",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-04-16",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-04-30",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/K2920KZpaulh",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/eb/6d/default-avatar-2020-19.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r946892727-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 942468354,
                "rating": 5,
                "title": "Cat best tour guide",
                "text": "Amazing tour with great comfort and care. Cat was a fabulous tour guide who showed and explained everything. Highly recommend.",
                "username": "Daniel B",
                "publishedDate": "2024-03-15",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-16",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "profileUrl": "https://Profile/danielbV9NR",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f3/e4/default-avatar-2020-30.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r942468354-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 942356176,
                "rating": 5,
                "title": "Trekking with Chang",
                "text": "We had an excellent tour with Chang for 2 days. It was an interesting experience and we had great weather. The ladies of the tribe accompanied us along the trickier tracks ",
                "username": "Paula F",
                "publishedDate": "2024-03-14",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-15",
                "language": "en",
                "submissionDomain": "nl.tripadvisor.com",
                "profileUrl": "https://Profile/M7701ZSpaulaf",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f3/e4/default-avatar-2020-30.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r942356176-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 942243813,
                "rating": 5,
                "title": "Great",
                "text": "Very friendly guide tour Sú. She showed us magnificent landscapes. I recommand !!!!\nShe explained us so much about the country. Very very nice !!!!!!",
                "username": "Sébastien g",
                "publishedDate": "2024-03-13",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-14",
                "language": "en",
                "submissionDomain": "tripadvisor.fr",
                "profileUrl": "https://Profile/s_bastiengR5473IV",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e8/5b/default-avatar-2020-61.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r942243813-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941854956,
                "rating": 5,
                "title": "Sapa review",
                "text": "Sapa trekking tour exceeded my expectations! Our tour guide (Vu) was exceptional \n\nThe hike wasn’t too difficult. The scenery was unreal",
                "username": "denniscQ8469BP",
                "publishedDate": "2024-03-11",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-12",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/denniscQ8469BP",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ee/68/default-avatar-2020-9.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941854956-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941730179,
                "rating": 5,
                "title": "Great experience",
                "text": "Cat was a phenomenal guide who was well organized and helped the group with anything we needed during the trek! Moderate trek but with the mud it can make it a little harder so make sure to bring the right gear! Cant recommend this tour enough.",
                "username": "Janaenay",
                "publishedDate": "2024-03-10",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-11",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/Janaenay",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f1/42/default-avatar-2020-20.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941730179-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941730059,
                "rating": 5,
                "title": "I love sapa!",
                "text": "The trip was amazing and I am already thinking about when I can come back. I will definitely book with this company again. Cat was an outstanding guide! So knowledgeable. She went above and beyond to make us feel comfortable and ensure everyone was happy. I loved that the group was small, there were 7 of us. The scenery was incredible, everyone we met in the villages was eager to share their craft and culture. The trek was challenging but I didn’t feel in over my head. Cat and the other guides with us made sure everyone was safe. Beautiful",
                "username": "franniea2024",
                "publishedDate": "2024-03-10",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-11",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/franniea2024",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e3/6a/default-avatar-2020-47.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941730059-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941730004,
                "rating": 5,
                "title": "!!!Ask for Cat!!!",
                "text": "Cat we our leader and went above and beyond. Took us on a fun and challenging hike.  Very insightful. THE BEST! I had misplaced some of the gifts I had bought from our trail helpers, and Cat graciously gifted what we had lost on our travels.",
                "username": "daniellI9335BV",
                "publishedDate": "2024-03-10",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-11",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-02-29",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/daniellI9335BV",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f4/d0/default-avatar-2020-33.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941730004-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941729935,
                "rating": 5,
                "title": "Great hiking experience in Sapa",
                "text": "Our trekking guide Cat for our 1.5 day hike is experience and helpful.  She makes sure all the members in the group are taken care of.   Highly recommended.",
                "username": "Wee Siong L",
                "publishedDate": "2024-03-10",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-11",
                "language": "en",
                "submissionDomain": "tripadvisor.com.sg",
                "profileUrl": "https://Profile/weesiongl2022",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/de/e7/default-avatar-2020-37.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941729935-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941729631,
                "rating": 5,
                "title": "Great moments",
                "text": "I travel with Sú. It was a very amaizing moment. The night was in a beautiful place and i met great pleople and the land is beautiful",
                "username": "Escape90618",
                "publishedDate": "2024-03-10",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-11",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/Escape90618",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e2/a7/default-avatar-2020-44.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941729631-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941600799,
                "rating": 5,
                "title": "Beautiful Sa Pa Tour",
                "text": "Chang was amazing! She was so friendly and informative. The weather was not great and she was patient and helpful with all of group helping navigate the slippery terrain.",
                "username": "traet2024",
                "publishedDate": "2024-03-09",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-10",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/traet2024",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ec/a2/default-avatar-2020-3.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941600799-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941598415,
                "rating": 5,
                "title": "Good experience!",
                "text": "May was an amazing guide, such a lovely person with great English and she shared a lot of interesting information during the trek. Anh Duc homestay was lovely, the rooms were clean and comfortable. Would recommend this tour to friends and family!",
                "username": "paulapR476NV",
                "publishedDate": "2024-03-09",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-10",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/paulapR476NV",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f2/eb/default-avatar-2020-27.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941598415-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941598409,
                "rating": 5,
                "title": "Beautiful trip with amazing guide",
                "text": "I highly recommend this tour. Our guide May was excellent, she speaks very good English and gabe us options every day regarding the difficulty of the track according to the weather. Great as a solo traveller as well because of the small group size. The accomodation was beautiful and quiet, food was great. This was much more relaxing than other tours I have done.",
                "username": "Quest49359235984",
                "publishedDate": "2024-03-09",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-10",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/Quest49359235984",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/de/5a/default-avatar-2020-36.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941598409-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941598324,
                "rating": 5,
                "title": "The best Sapa trekking tour",
                "text": "This is a great trekking trip to do in Sapa! Our guide May was very helpful and informative, and made sure we were comfortable with the trails that we were taking, the overnight stay and food in the Anh Duc homestay was fantastic as well! Would recommend this tour 100%",
                "username": "rachelpH7994GR",
                "publishedDate": "2024-03-09",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-10",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/rachelpH7994GR",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ec/a2/default-avatar-2020-3.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941598324-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941577835,
                "rating": 3,
                "title": "Cat was great, the rest not so much! Transport terrible!",
                "text": "Cat was fantastic as a guide such a lovely person, the trek part was amazing!. Although a few times at the trek we are approached by the locals who wre very manipulative and force you to buy there stuff which wasnt very good. A no should mean no. The bungalow was beautiful but again just no organisation, dinnee and breakfast were late and breakfast wqs veey bad, a few sugary crepes. The biggest problem was the transport there and back. The sleeper bus in the pictures was not what we got. It was unclean and smelly. On the way back the driver of the bus was so rude. The bus smelled like feet and farts and we sat the for an extra hour waiting for people. Trek was great but transport was terrible. We paid to be picked up from our hotel and dropped off there again, they just dropped us off at some random spot and we has ro walk half an hour to our hotel at 11pm at night. We weren't happy. Fix these things and it would be an amazing tour",
                "username": "O1736AYjohnp",
                "publishedDate": "2024-03-09",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-09",
                "language": "en",
                "submissionDomain": "tripadvisor.com.au",
                "stayDate": "2024-02-29",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/O1736AYjohnp",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ee/10/default-avatar-2020-8.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941577835-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941476445,
                "rating": 5,
                "title": "Once in a lifetime trip — worth it!",
                "text": "We chose the nature hike and although it was muddy and rainy, the trip was worth it because of our amazing guide Cat, who is such a kind and capable person (girlboss). The homestay was very nice and so was the food. A once in a lifetime experience.",
                "username": "elizabethpM8176PQ",
                "publishedDate": "2024-03-08",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-09",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/elizabethpM8176PQ",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ec/3d/default-avatar-2020-1.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941476445-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941476321,
                "rating": 5,
                "title": "Amazing tour guide Cat",
                "text": "One of the most amazing trips of my life. Cat, the tour guide was absolutely spectacular, she made the trip truly incredible, I loved the views",
                "username": "Dream26009536000",
                "publishedDate": "2024-03-08",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-09",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/Dream26009536000",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/eb/a3/default-avatar-2020-38.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941476321-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941476303,
                "rating": 5,
                "title": "Take Cat as your tour guide! Absolute girlboss ;)",
                "text": "Our tourguide (Cat) was an absolute gem! Honest, very good english, took care of us while walking, assisting us while walking and timing breaks very well! Told us a lot about the local culture and could answer questions about everything!  \n\nTake BOOTS or any sort of trekking shoes, it rained during our stay and the path was very muddy, sneakers will not withhold it, youll slip 24/7, especially 2nd day goes through wet areas so take waterproof gear.",
                "username": "gerrymR5245GW",
                "publishedDate": "2024-03-08",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-09",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/gerrymR5245GW",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ea/2e/default-avatar-2020-67.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941476303-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941476186,
                "rating": 5,
                "title": "Great trip!",
                "text": "Cat the tour guide was the best! She is the definition of girl boss. She took the best care of us and was so fun to be around. The home stay was clean and pretty, albeit cold. Sapa overall has been an amazing experience.",
                "username": "jennylB5604JE",
                "publishedDate": "2024-03-08",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-09",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/jennylB5604JE",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ee/db/default-avatar-2020-10.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941476186-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941368605,
                "rating": 5,
                "title": "Wonderful",
                "text": "Great adventure, lot of fun and information on the trip from our tourguide named Kuh. The homestay was also a beautiful, good food and drinks. Best greetings, Horst",
                "username": "971horstc",
                "publishedDate": "2024-03-07",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-08",
                "language": "en",
                "submissionDomain": "tripadvisor.co.uk",
                "stayDate": "2024-03-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/971horstc",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e2/e6/default-avatar-2020-45.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941368605-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 941293937,
                "rating": 5,
                "title": "Amazing",
                "text": "Girls are amazing, drink are amazing, place is amazing, food is amazing, cooking class is amazing, room is amazing, view is amazing",
                "username": "valentinasE7021RW",
                "publishedDate": "2024-03-07",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-03-07",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-03-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/valentinasE7021RW",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e4/59/default-avatar-2020-49.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r941293937-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 936124953,
                "rating": 5,
                "title": "Wonderful experience with brilliant views",
                "text": "Khu was a lovely tour guide and the tour was very informative, fun and the landscapes were beautiful. We managed to see lots in the 2 days we were there.",
                "username": "alv2hu",
                "publishedDate": "2024-01-30",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-31",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/alv2hu",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f6/0d/default-avatar-2020-34.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r936124953-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 936011518,
                "rating": 4,
                "title": "Beautiful hotel, but no heating!!",
                "text": "Congratulations to Bill Bensley the architect of this magnificent hotel, the attention to detail is exquisite. Each area is pure joy to any lover of art and design. \n\nThe cocktail lounge is a triumph, the staff are friendly and the bar menu eclectic, however as other have said service is slow. In each area staff seemed to be bogged down in paperwork. It is not possible to charge drinks to your room which is inconvenient when there is a limit to how much you can take from the atm.\n\nOverall the whole experienced was spoilt by the fact that the whole hotel was uncomfortably cold the majority of people were wearing puffs jackets to breakfast. We ate in the dining room once because of this. \n\nThe swimming pool is spectacular but again too cold to enjoy. \n\nIf I came to Sapa again I would not stay 4 nights here but I am thankful  to have had the experience.",
                "username": "Cocomoma",
                "publishedDate": "2024-01-29",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-30",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/Cocomoma",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f2/b8/default-avatar-2020-26.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r936011518-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 935923005,
                "rating": 5,
                "title": "Great agent",
                "text": "Recommanded to lovely Ms Tira for helping our journey to come here.my friend are happy even at sapa is so cold.but we are enjoywed the moments.",
                "username": "Climber08253188460",
                "publishedDate": "2024-01-29",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-29",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/Climber08253188460",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/eb/6d/default-avatar-2020-19.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r935923005-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 935776171,
                "rating": 5,
                "title": "Great time inMisty Sapa with Mu",
                "text": "Great time with Mu! She explained a lot about village life and the different communities around Sapa. Weather wasn’t the best but Mu did her best to point out the sights. Village ladies help you in the muddy areas. Advise wearing gumboots when muddy instead of trekking boots!",
                "username": "Dina R",
                "publishedDate": "2024-01-27",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-28",
                "language": "en",
                "submissionDomain": "tripadvisor.co.uk",
                "profileUrl": "https://Profile/Dinaranc",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ee/db/default-avatar-2020-10.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r935776171-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 935569893,
                "rating": 5,
                "title": "Sa Pa",
                "text": "The tour was really nice ! Our tour guide Vu is really nice and super helpful with answering questions. As I was not prepared for the rice fields trek (not proper shoes) I was slipping all the time but Vu was there to give me a helping hand and make sure I won't fall. \n\nDefinitely recommend it !",
                "username": "_O5557NL",
                "publishedDate": "2024-01-25",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-26",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/_O5557NL",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/eb/e3/default-avatar-2020-59.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r935569893-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 935568548,
                "rating": 5,
                "title": "The tour was amazing. it was foggy and it rained a little, but it doesn't matter, we had a great time. our guide was Gia",
                "text": "The tour was amazing. it was foggy and it rained a little, but it doesn't matter, we had a great time. our guide was Giang Thi Su, she was excellent",
                "username": "moscowcity1990",
                "publishedDate": "2024-01-25",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-26",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/moscowcity1990",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e8/ea/default-avatar-2020-63.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r935568548-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 935470236,
                "rating": 5,
                "title": "Cultural experience",
                "text": "Cat was our guide for this trip and she was great! We learnt a lot about her Hmong culture and life. The weather was not great so we didn’t get to see much, will probably come back again. Highly recommended.",
                "username": "sngck",
                "publishedDate": "2024-01-24",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-25",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/sngck",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/eb/e3/default-avatar-2020-59.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r935470236-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 935173524,
                "rating": 5,
                "title": "Awesome",
                "text": "Khu made this trip amazing. She was the best guide. She told a lot of beautiful stories about the villages and took us to the most beautiful places. Food was amazing and the homestay as well. I would 100% recommend",
                "username": "ramezn2024",
                "publishedDate": "2024-01-23",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-24",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/ramezn2024",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e2/11/default-avatar-2020-41.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r935173524-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 935070831,
                "rating": 5,
                "title": "Very nice experience with the guide Vu",
                "text": "Despite very foggy weather, we had a very good time with our guide VU.\nBe careful in the home stay they do not have any heater, you need 2 blankets to sleep once 5C in the room.",
                "username": "Mishka22222",
                "publishedDate": "2024-01-22",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-23",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-01-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/Mishka22222",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f1/42/default-avatar-2020-20.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r935070831-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934955718,
                "rating": 5,
                "title": "Hike and homestay",
                "text": "What a wonderful experience with our local guide Cat. Two days of nature walk and a very hospitable home stay at hoa chanh. As much mud as laughs and smiles. Highly recommended. Bring a change of clothes and get into the spirit of Sapa.",
                "username": "Dream32114746132",
                "publishedDate": "2024-01-21",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-22",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/Dream32114746132",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e9/bb/default-avatar-2020-65.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934955718-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934951658,
                "rating": 5,
                "title": "Sapa overnight home stay hike",
                "text": "Amazing views, home stay was so friendly and the food was great. Tour guide Mai was lovely and very helpful with the muddy trek.",
                "username": "DayTrip44070751579",
                "publishedDate": "2024-01-21",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-21",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "FAMILY",
                "profileUrl": "https://Profile/DayTrip44070751579",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f1/06/default-avatar-2020-18.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934951658-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934843893,
                "rating": 5,
                "title": "Nice tour with Sù as our guide",
                "text": "We had a nice trip with Sù as our guide! We stayed in bungalows and went on two hikes, and visited a lot of small local villages. \nDefinitely recommend.",
                "username": "Maps50174187211",
                "publishedDate": "2024-01-20",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-21",
                "language": "en",
                "submissionDomain": "tripadvisor.dk",
                "profileUrl": "https://Profile/Maps50174187211",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e9/bb/default-avatar-2020-65.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934843893-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934740310,
                "rating": 5,
                "title": "Great tour with our local guide May",
                "text": "We liked our tour very much. Our local tour guide May was amazing and explained a lot about her culture and the different folks who live around Sapa. We definitly recommend to do the tour with her.",
                "username": "Road66658464423",
                "publishedDate": "2024-01-19",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-20",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/Road66658464423",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e9/60/default-avatar-2020-64.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934740310-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934738275,
                "rating": 5,
                "title": "Great experience",
                "text": "Really enjoyed this tour. Our guide Vu was a fountain of knowledge, very friendly and funny as well as she guided us along the trekking routes. Some of the routes were a little challenging due to the mud but it was worth it as the views are breathtaking.",
                "username": "Mihaela I",
                "publishedDate": "2024-01-19",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-20",
                "language": "en",
                "submissionDomain": "tripadvisor.co.uk",
                "profileUrl": "https://Profile/mihaelai709",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e4/2d/default-avatar-2020-48.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934738275-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934642191,
                "rating": 5,
                "title": "Amazing",
                "text": "It was a very good experience, i'd definitely comeback. Our guide Zizi gave us all the support we needed. If you thinking about to come, I really recommend you to.",
                "username": "kawana2024",
                "publishedDate": "2024-01-18",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-19",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/kawana2024",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e7/fe/default-avatar-2020-58.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934642191-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934642059,
                "rating": 5,
                "title": "A most incredible experience",
                "text": "Zizi was an absolutely awesome guide. Her help along with the other local women helping us navigate the muddy and slippery path, enabled us to manage the trek at 65 and 57 years of age. The views were breath taking. The home stay accommodation exceeded expectations with good laughs and excellent food and drinks. I would totally recommend this tour.",
                "username": "kimwD4365GQ",
                "publishedDate": "2024-01-18",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-19",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/kimwD4365GQ",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e7/3d/default-avatar-2020-55.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934642059-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934641600,
                "rating": 5,
                "title": "Sapa trek",
                "text": "Sapa lives up to the expectations and the views are amazing. Mu our tour guide was amazing and provided all the information needed. \n\nWould recommend to wear proper trekking shoes for the trek, and avoid doing the trek during the rainy seasons. Very slippery and dangerous, but a lot of the local ladies do help and assist but expect you to buy their items at the end of the trek.",
                "username": "54joachiml",
                "publishedDate": "2024-01-18",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-19",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/54joachiml",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e2/81/default-avatar-2020-43.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934641600-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934617685,
                "rating": 2,
                "title": "Sa pa tour December 1",
                "text": "Pro sleeper bus is public. You can ly down and sleep,  Multiple stops , food dinner is good, breakfast is ok, is 3 star hotel, good weather, \n1st day hike is good. But hike to village coming back is up hill. Your guide is great.  But speak Vietnamese more than English. You need to bring water bottle. Need hiking shoes or tennis shoe with grid sole.\n\nCons: arrangement's time not good. Kids in street beg to buy stuff , 3rd world country,\nStreets in repair , bad hike, is far hike back to hotel , uphill a lot, no rice infield, new tour guide walks ahead, have no path on hike trip, some people get lost if you are not with tour guide. Bus pickup back to Hanoi quarter in weekend, is closed off at the old quarter perimeter, you have to walk thru tofu d your hotel or got lost, have to ask people for hotel directions. No information about rice field , \nLocal vendor ask you to buy stuff",
                "username": "Go43669910788",
                "publishedDate": "2024-01-18",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-18",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-11-30",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/Go43669910788",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/df/99/default-avatar-2020-40.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934617685-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934290388,
                "rating": 5,
                "title": "Great trekking",
                "text": "We had the pleasure of being guided by Vu. She was very enthustiatic about her home village and told us alot of exciting local stuff. The weather was quit bad, but the ricefields were still beautiful and the spirits were high.",
                "username": "Wander59116155216",
                "publishedDate": "2024-01-16",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-17",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2024-01-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/Wander59116155216",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/df/99/default-avatar-2020-40.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934290388-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 934188315,
                "rating": 5,
                "title": "Top Trekking Tour!",
                "text": "Fantastic Trekking. Khu was the perfect tour guide. She catered for all abilities and looked after  us very well and tended to out every need.",
                "username": "Kristina S",
                "publishedDate": "2024-01-15",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2024-01-16",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "stayDate": "2024-01-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/kristinastroud",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e8/91/default-avatar-2020-62.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r934188315-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929623776,
                "rating": 5,
                "title": "Amazing. Every traveler should experience this tour!",
                "text": "Absolutely amazing 2-day hike w/ overnight stay lead by May. Super informative as we learned about all the villages & the local people. She ensured we had a great time & that we were always safe. For anyone visiting Vietnam, I highly recommend signing up for this tour!",
                "username": "922lindsayl",
                "publishedDate": "2023-12-15",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-16",
                "language": "en",
                "submissionDomain": "tripadvisor.com",
                "profileUrl": "https://Profile/922lindsayl",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-o/08/1c/99/d9/lindsay-l.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929623776-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929623704,
                "rating": 5,
                "title": "Amazing trekking/homestay experience ",
                "text": "The views were amazing and the trekking was a cool experience.  this was a great trip to explore the villages near Sapa. Our guide May was amazing and very helpful. I would recommend this everyone!",
                "username": "Companion09256271522",
                "publishedDate": "2023-12-15",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-16",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/sheikhs367",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e4/a9/default-avatar-2020-50.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929623704-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929623630,
                "rating": 5,
                "title": "Great tour!",
                "text": "Such a good trip! Our tour guide May was amazing, super friendly and made the whole trip really enjoyable! Our overnight home stay was also really fun, and we saw some incredible views and villages on the hikes - 100% recommend! ",
                "username": "591georgiew",
                "publishedDate": "2023-12-15",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-16",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/591georgiew",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/eb/6d/default-avatar-2020-19.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929623630-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929623618,
                "rating": 5,
                "title": "Great experience",
                "text": "It was a great experience. Our local guide May was so friendly and gave great insights of traditions and the life of the locals. The nature is awesome.",
                "username": "Timo R",
                "publishedDate": "2023-12-15",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-16",
                "language": "en",
                "submissionDomain": "tripadvisor.de",
                "profileUrl": "https://Profile/757timor",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ef/73/default-avatar-2020-13.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929623618-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929623576,
                "rating": 5,
                "title": "Incredible views and a great tour guide (May)",
                "text": "May was an excellent tour guide, really friendly and informative! We had a great time trekking through the villages and had a very nice stay at the homestay!",
                "username": "H1888CDgeorgec",
                "publishedDate": "2023-12-15",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-16",
                "language": "en",
                "submissionDomain": "tripadvisor.co.uk",
                "profileUrl": "https://Profile/H1888CDgeorgec",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e2/81/default-avatar-2020-43.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929623576-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929334773,
                "rating": 5,
                "title": "Nice experience. Good hike. Good exercise. ",
                "text": "Zie was our guide. She was great! Very kind, funny and informative. Thank you for showing us Sapa, we had a great time. ",
                "username": "danieleR6593ER",
                "publishedDate": "2023-12-12",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-13",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/danieleR6593ER",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e7/fe/default-avatar-2020-58.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929334773-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929334692,
                "rating": 5,
                "title": "Great trip with Zie as our host ",
                "text": "Zie was an amazing guide. She was very accomodating for our group and shared a lot of local knowledge and information with us. The homestay had all the basics (bungalow). A great way to meet other travelers over dinner. \nWould recommend this trip. ",
                "username": "641phoebeh",
                "publishedDate": "2023-12-12",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-13",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/641phoebeh",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e6/ea/default-avatar-2020-54.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929334692-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929334398,
                "rating": 5,
                "title": "Sapa tour is a must!",
                "text": "Very well organised tour. You really get an authentic experience as you are lead by the locals around the mountains, through the rice fields and amongst the local villages. Hopefully you get Zie as a tour guide because she is amazing and we had some great conversations with her about Vietnam.",
                "username": "C8208SRalexj",
                "publishedDate": "2023-12-12",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-13",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/C8208SRalexj",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ea/b2/default-avatar-2020-69.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929334398-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929334389,
                "rating": 5,
                "title": "Thank you Zie!!",
                "text": "I did the overnight trekking in Sapa led by Zie and she did such a fantastic job in showing us the beauty of Sapa and the villages nearby. The bungalow is set at the most scenic area of Sapa overlooking the rice fields. Though December is a bit misty, Sapa is such a peaceful place to wind down and be one with nature. HIGHLY RECOMMEND!!",
                "username": "60josies",
                "publishedDate": "2023-12-12",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-13",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/60josies",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f0/9f/default-avatar-2020-16.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929334389-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929334354,
                "rating": 5,
                "title": "Amazing hiking experience",
                "text": "We had a great 2 days of hiking with Zie. We went through bamboo forests, waterfalls, rice fields and much more. Overnight we stayed at a local house which was a great experinece as well. Definitely recommend to everyone who likes being in the nature",
                "username": "808ekin_",
                "publishedDate": "2023-12-12",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-13",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/808ekin_",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e7/fe/default-avatar-2020-58.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929334354-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929236349,
                "rating": 5,
                "title": "Excellent trekking experience with Mu",
                "text": "We had a wonderful experience with our tour guide Mu on our 1 day trekking of Ta Van and Lao Chai village\n Mu was very fluent in English and knowledgeable of the location.   ",
                "username": "Trail60828827907",
                "publishedDate": "2023-12-11",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-12",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/Trail60828827907",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/77/ae/default-avatar-2020-2.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929236349-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929236305,
                "rating": 5,
                "title": "Best guide in Sapa! Mu!",
                "text": "We had Mu as my guide for two days. She was extremely knowledgeable and took us to some amazing spots that were very picturesque and amazing to see.  I loved every part of the two days in Sapa and I would look for Mu when I come back to Sapa again :) thank you Mu for an amazing two days :)",
                "username": "Tour04734200733",
                "publishedDate": "2023-12-11",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-12",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/Tour04734200733",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f1/42/default-avatar-2020-20.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929236305-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929235120,
                "rating": 5,
                "title": "Trekking in the rice terrace and local villages ",
                "text": "We did the tour in Sapa with our local guide, Vu. The tour was great, everything was well organized and good planned. The food in the village where we slept was delicious. We walk through the rice terraces, the bamboo forest and three small beautiful villages. Everything was perfect. Definitely recommended! ",
                "username": "Valentinadifalco",
                "publishedDate": "2023-12-11",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-12",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/Valentinadifalco",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e4/a9/default-avatar-2020-50.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929235120-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929235079,
                "rating": 5,
                "title": "Amazing experience!!!",
                "text": "The tour was amazing. We walked along the rice terrace and we saw a lot of tipical vietnamese villages\nThe guide Vu was kind and very friendly. \nI recommend this tour!!!",
                "username": "esiag2017",
                "publishedDate": "2023-12-11",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-12",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/esiag2017",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/e7/fe/default-avatar-2020-58.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929235079-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 929235078,
                "rating": 5,
                "title": "I recommend this tour!",
                "text": "I strongly recommend this tour, views were amazing and the homestay too. I especially have to thank our guide Vu who was very kind and funny. ",
                "username": "stefanogQ7296CJ",
                "publishedDate": "2023-12-11",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-12",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/stefanogQ7296CJ",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/df/99/default-avatar-2020-40.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r929235078-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 928912784,
                "rating": 5,
                "title": "Thank you Vu",
                "text": "Vu told us a lot about the village and the people. It was a nice hike down the hill.\nBeautiful view.",
                "username": "228janinak",
                "publishedDate": "2023-12-09",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-09",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/228janinak",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f1/b8/default-avatar-2020-22.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r928912784-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 928912664,
                "rating": 5,
                "title": "Lovely informative tour through Sapa from Vu",
                "text": "Super nice experience at Sapa with our lovely tour guide Vu. Could ask her a lot of questions which she liked to answer.",
                "username": "jolinev298",
                "publishedDate": "2023-12-09",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-09",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "SOLO",
                "profileUrl": "https://Profile/jolinev298",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f6/0d/default-avatar-2020-34.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r928912664-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 928789255,
                "rating": 5,
                "title": "Amazing stay and great communication prior",
                "text": "Great place to take a trip right from Hanoi. Stunning views and really helpful staff. Our tour guide Vu was amazing, she explained anything we wanted to know about her people’s culture and more. The best part was the communication before getting here, as a young traveller I was taken very good care of and given very specific times and places for pick up, I also messed something up on my side of things and she walked me through every step and explained what to do thoroughly. ",
                "username": "307flynng",
                "publishedDate": "2023-12-07",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-08",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/307flynng",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/f4/d0/default-avatar-2020-33.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r928789255-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 928789011,
                "rating": 5,
                "title": "Vu was great!",
                "text": "We had great wether and visibility for our hike as well as our helpful and friendly tour guide Vu. We trekked through the valley and saw a great waterfall, the home stay was very comfortable and accomodating with good food, hot showers and “happy water”.",
                "username": "I7064OMbens",
                "publishedDate": "2023-12-07",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-08",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "FRIENDS",
                "profileUrl": "https://Profile/I7064OMbens",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ef/73/default-avatar-2020-13.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r928789011-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            },
            {
                "id": 928788994,
                "rating": 5,
                "title": "Very nice trekking",
                "text": "Vu was so nice to guide us through the trekkings. She was with us the whole trip and helped us in everything we needed. We highly recommend this.",
                "username": "46manys",
                "publishedDate": "2023-12-07",
                "locationName": "Sapa 2 Days 1 Night From Hanoi - Overnight in Ta Van Village",
                "placeType": "ACTIVITY",
                "locationId": 16840399,
                "createdDate": "2023-12-08",
                "language": "en",
                "submissionDomain": null,
                "stayDate": "2023-12-31",
                "tripType": "COUPLES",
                "profileUrl": "https://Profile/46manys",
                "avatarUrl": "https://media-cdn.tripadvisor.com/media/photo-t/1a/f6/ef/9c/default-avatar-2020-14.jpg",
                "additionalRatings": [],
                "reviewDetailPageRouteUrl": "https://ShowUserReviews-g293924-d16840399-r928788994-Sapa_2_Days_1_Night_From_Hanoi_Overnight_in_Ta_Van_Village-Hanoi.html"
            }
        ];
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
            await this.historySearch_repository.create({
                userId: user?._id,
                searchText: body.keyword
            });
            let options = {
                skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
                limit: parseInt(limit),
            };
            options.sort = {
                updated_at: -1
            };
            const [google_data, data] = await Promise.all([
                this.google_map_service.placesSearchText(body.keyword),
                this.main_repository.findAll(reSearch, null, options)
            ]);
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
                location: google_data,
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
    async genContentForList(item, { curency_setting, lang, user }) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const [weatherData, listPrice, bookmark, listGift] = await Promise.all([
            this.weather_service.getTourWeatherById(item?._id),
            this.price_service.findByLangAndTourId(item?._id),
            this.bookmark_service.serviceCheckBookmark(item?._id, user),
            this.gift_repository.findAllNoCount({
                tourId: item?._id
            })
        ]);
        let minPrice = 0;
        for await (const item of listPrice) {
            if (item?.price < minPrice || minPrice == 0) {
                minPrice = item?.price;
            }
        }
        return new res_search_dto_1.ResTourStyleList(item, lang, default_lang, {
            weather: weatherData, curency: curency_setting,
            price: minPrice,
            bookmark,
            gift: listGift ? listGift.map(item => new res_gift_dto_1.ResGiftInListTour(item, lang, default_lang)) : []
        });
    }
};
exports.AppTourService = AppTourService;
exports.AppTourService = AppTourService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __param(1, (0, common_1.Inject)('TravelTypeRepositoryInterface')),
    __param(2, (0, common_1.Inject)('GiftRepositoryInterface')),
    __param(3, (0, common_1.Inject)('RecentlViewedRepositoryInterface')),
    __param(4, (0, common_1.Inject)('HistorySearchRepositoryInterface')),
    __param(16, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, tours_service_1.ToursService,
        config_1.ConfigService,
        tour_schedule_service_1.TourScheduleService,
        tour_price_service_1.TourPriceService,
        tours_review_service_1.ToursReviewService,
        tour_service_service_1.TourServiceService,
        curency_service_1.CurencyService,
        weather_service_1.ToursWeatherService,
        bookmark_service_1.BookmarkService,
        google_map_service_1.GoogleMapService,
        order_service_1.AppOrderService, Object])
], AppTourService);
//# sourceMappingURL=tour.service.js.map