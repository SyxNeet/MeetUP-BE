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
let AppLocationService = class AppLocationService {
    constructor(main_repository, configService, httpService, cacheService) {
        this.main_repository = main_repository;
        this.configService = configService;
        this.httpService = httpService;
        this.cacheService = cacheService;
    }
    async serviceGetLocation(query, user) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let reSearch = {
            is_active: "approved"
        };
        let options = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        };
        const data = await this.main_repository.findAll(reSearch, null, options);
        return {
            count: data.count,
            items: data.items.map(item => new res_location_dto_1.ResAppLocation(item, lang, default_lang)),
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
                title: "Special things in " + info.name,
                "type": "location-special",
                "style": "grid",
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
        ].concat(info?.travelTypeList.map(item => ({
            id: item._id,
            title: item?.name,
            "type": "travel-tour",
            "style": "slide",
            options: {
                limit: 6
            }
        })), [{
                id: 'another-location',
                title: "Another location",
                "type": "location-another",
                "style": "slide",
                options: {
                    limit: 6
                }
            }]);
    }
    async getLocationWeatherById(id) {
        const locationInfo = await this.main_repository.findOneById(id);
        if (locationInfo) {
            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0');
            var yyyy = today.getFullYear();
            const lat = locationInfo?.location?.coordinates[0];
            const long = locationInfo?.location?.coordinates[1];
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
};
exports.AppLocationService = AppLocationService;
exports.AppLocationService = AppLocationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('LocationRepositoryInterface')),
    __param(3, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, config_1.ConfigService,
        axios_1.HttpService, Object])
], AppLocationService);
//# sourceMappingURL=location.service.js.map