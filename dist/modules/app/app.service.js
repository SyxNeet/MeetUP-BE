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
const setting_service_1 = require("../setting/setting.service");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
let AppService = class AppService {
    constructor(curency_service, lang_service, settingService, cacheService) {
        this.curency_service = curency_service;
        this.lang_service = lang_service;
        this.settingService = settingService;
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
        const dataCache = await this.cacheService.get(`home-setting`);
        if (dataCache) {
            return dataCache;
        }
        else {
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
                    id: '66482a46684a48719f0eec44',
                    title: 'Best choices this month',
                    type: 'travel-tour',
                    style: 'slide',
                    options: {
                        limit: 4,
                    },
                },
            ];
            const listTravelType = await this.settingService.serviceGetSetting("66bf2d8f288ac3584604cca2");
            if (listTravelType?.data) {
                for await (const item of listTravelType?.data) {
                    data.push({
                        id: item?._id ? item?._id : item?.id,
                        title: item?.name,
                        type: 'travel-tour',
                        style: 'horizontal',
                        options: {
                            limit: 5,
                        },
                    });
                }
            }
            await this.cacheService.set(`home-setting`, data);
            return data;
        }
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
    __param(3, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [curency_service_1.CurencyService,
        lang_service_1.LangService,
        setting_service_1.SettingService, Object])
], AppService);
//# sourceMappingURL=app.service.js.map