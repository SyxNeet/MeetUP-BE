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
exports.ToursWeatherService = void 0;
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const common_1 = require("@nestjs/common");
const tours_service_1 = require("../tours/tours.service");
const cache_manager_1 = require("@nestjs/cache-manager");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
let ToursWeatherService = class ToursWeatherService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory, configService, tourService, httpService, cacheService) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
        this.configService = configService;
        this.tourService = tourService;
        this.httpService = httpService;
        this.cacheService = cacheService;
    }
    async findWeatherByTourId(id, options) {
        return this.main_repository.findAll({ tourId: id }, null, options);
    }
    async getTourWeatherById(id) {
        const tourInfo = await this.tourService.findOne(id);
        if (tourInfo) {
            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0');
            var yyyy = today.getFullYear();
            const lat = tourInfo?.destination?.location?.latitude;
            const long = tourInfo?.destination?.location?.longitude;
            const weatherCache = await this.cacheService.get(`weather-${dd}${mm}${yyyy}-lat-${lat}-long-${long}`);
            if (tourInfo?.destination?.location?.latitude && tourInfo?.destination?.location?.longitude) {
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
            else {
                return {
                    current: {
                        temp: 0,
                        icon: 'https://openweathermap.org/img/wn/10d@2x.png'
                    },
                    daily: []
                };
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
    async getTourWeatherByLocation(lat, long) {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var yyyy = today.getFullYear();
        const weatherCache = await this.cacheService.get(`weather-${dd}${mm}${yyyy}-lat-${lat}-long-${long}`);
        if (lat && long) {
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
        else {
            return {
                current: {
                    temp: 0,
                    icon: 'https://openweathermap.org/img/wn/10d@2x.png'
                },
                daily: []
            };
        }
    }
};
exports.ToursWeatherService = ToursWeatherService;
exports.ToursWeatherService = ToursWeatherService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('TourWeatherRepositoryInterface')),
    __param(5, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, casl_ability_factory_1.CaslAbilityFactory,
        config_1.ConfigService,
        tours_service_1.ToursService,
        axios_1.HttpService,
        cache_manager_1.Cache])
], ToursWeatherService);
//# sourceMappingURL=weather.service.js.map