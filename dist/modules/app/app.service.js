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
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
let AppService = class AppService {
    constructor(curency_service, lang_service, cacheService) {
        this.curency_service = curency_service;
        this.lang_service = lang_service;
        this.cacheService = cacheService;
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
                id: 'recently-viewed',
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
                title: 'Locations',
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
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [curency_service_1.CurencyService,
        lang_service_1.LangService, Object])
], AppService);
//# sourceMappingURL=app.service.js.map