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
exports.AppLocationService = void 0;
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const res_location_dto_1 = require("./dto/res.location.dto");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const axios_1 = require("@nestjs/axios");
const res_gift_1 = require("../gifts/dto/res.gift");
const curency_service_1 = require("../../../curency/curency.service");
let AppLocationService = class AppLocationService {
    constructor(main_repository, gift_repository, configService, httpService, curency_service, cacheService) {
        this.main_repository = main_repository;
        this.gift_repository = gift_repository;
        this.configService = configService;
        this.httpService = httpService;
        this.curency_service = curency_service;
        this.cacheService = cacheService;
    }
    async serviceGetLocation(query, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let reSearch = {
            is_active: "approved",
        };
        if (other?.block) {
            reSearch._id = {
                $ne: other?.block,
            };
        }
        let options = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        };
        const data = await this.main_repository.findAll(reSearch, null, options);
        const list = [];
        for await (const item of data.items) {
            const [giftData] = await Promise.all([
                this.gift_repository.findCount({
                    locationId: item?._id
                }),
            ]);
            list.push(new res_location_dto_1.ResAppLocation(item, lang, default_lang, {
                gift: giftData
            }));
        }
        return {
            count: data.count,
            items: list,
        };
    }
    async getLocationById(id, user) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id);
        const info = new res_location_dto_1.ResAppLocation(data, lang, default_lang);
        return [
            {
                id: id,
                title: "Special gift",
                "type": "location-gift",
                "style": "slide",
                options: {
                    limit: 4
                }
            },
            {
                id: id,
                title: "Weather",
                "type": "location-weather",
                "style": "grid",
                options: {
                    limit: 4
                }
            },
            {
                id: id,
                title: "Tours",
                "type": "tour-by-location",
                "style": "slide",
                options: {
                    limit: 6,
                    view_all: false
                }
            },
        ].concat([{
                id: id,
                title: "Another location",
                "type": "location-another",
                "style": "slide",
                options: {
                    limit: 6
                }
            }]);
    }
    async getLocationGiftById(id, body, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, ...filter } = body;
        let reSearch = {
            locationId: id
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
    async getLocationWeatherById(id) {
        const locationInfo = await this.main_repository.findOneById(id);
        if (locationInfo) {
            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0');
            var yyyy = today.getFullYear();
            const lat = locationInfo?.location?.coordinates[1];
            const long = locationInfo?.location?.coordinates[0];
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
                            icon: `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`,
                            type: current.weather[0].icon
                        },
                        daily: daily.map((item) => ({
                            day: (new Date(item.dt * 1000)).getDay(),
                            min: item.temp.min,
                            max: item.temp.max,
                            icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
                            type: item.weather[0].icon,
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
    async getLocationByIdMap(id) {
        const locationInfo = await this.main_repository.findOneByCondition({
            "map.id": id
        });
        if (locationInfo) {
            return locationInfo;
        }
        return null;
    }
    async getLocationInfoById(id) {
        return this.main_repository.findOneById(id);
    }
};
exports.AppLocationService = AppLocationService;
exports.AppLocationService = AppLocationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('LocationRepositoryInterface')),
    __param(1, (0, common_1.Inject)('GiftRepositoryInterface')),
    __param(5, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, Object, config_1.ConfigService,
        axios_1.HttpService,
        curency_service_1.CurencyService, Object])
], AppLocationService);
//# sourceMappingURL=location.service.js.map