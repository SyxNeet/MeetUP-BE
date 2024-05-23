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
const common_1 = require("@nestjs/common");
const tours_service_1 = require("../tours/tours.service");
const res_search_dto_1 = require("./dto/res.search.dto");
const nestjs_i18n_1 = require("nestjs-i18n");
const config_1 = require("@nestjs/config");
const res_tour_detai_dto_1 = require("./dto/res.tour-detai.dto");
const tour_schedule_service_1 = require("../tour-schedule/tour-schedule.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
const tours_review_service_1 = require("../tour-reviews/tours-review.service");
let AppService = class AppService {
    constructor(main_repository, tourService, configService, schedule_service, price_service, review_service) {
        this.main_repository = main_repository;
        this.tourService = tourService;
        this.configService = configService;
        this.schedule_service = schedule_service;
        this.price_service = price_service;
        this.review_service = review_service;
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
    async getTourByTravelTour(id, body) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { page, limit, type, ...filter } = body;
        let reSearch = {
            is_active: "approved"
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
        return {
            type: type,
            count: data.count,
            items: data.items.map(item => new res_search_dto_1.ResTourByTravelType(item, lang, default_lang)),
        };
    }
    async getTourById(id) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id);
        const [schedule_beforce, price_before] = await Promise.all([
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
        ]);
        return new res_tour_detai_dto_1.ResTourById(data, lang, default_lang, {
            schedule_beforce, price_before
        });
    }
    async getTourReviewByIdOverview(id, options) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        return this.review_service.findOverviewByTourId(id, options);
    }
    async getTourWeatherById(id, options) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        return this.review_service.findOverviewByTourId(id, options);
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __metadata("design:paramtypes", [Object, tours_service_1.ToursService,
        config_1.ConfigService,
        tour_schedule_service_1.TourScheduleService,
        tour_price_service_1.TourPriceService,
        tours_review_service_1.ToursReviewService])
], AppService);
//# sourceMappingURL=app.service.js.map