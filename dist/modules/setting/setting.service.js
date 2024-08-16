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
exports.SettingService = void 0;
const common_1 = require("@nestjs/common");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const config_1 = require("@nestjs/config");
const cache_manager_1 = require("@nestjs/cache-manager");
const nestjs_i18n_1 = require("nestjs-i18n");
const curency_service_1 = require("../curency/curency.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
const weather_service_1 = require("../weathers/weather.service");
let SettingService = class SettingService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, tour_repository, configService, curency_service, price_service, weather_service, cacheService) {
        super(main_repository);
        this.main_repository = main_repository;
        this.tour_repository = tour_repository;
        this.configService = configService;
        this.curency_service = curency_service;
        this.price_service = price_service;
        this.weather_service = weather_service;
        this.cacheService = cacheService;
    }
    async getAll(query, user) {
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let data = [];
        let options = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
            sort: {
                created_at: -1,
            }
        };
        const dataList = await this.main_repository.findAll({}, null, options);
        if (dataList) {
            for await (const index of dataList.items) {
                const info = await this.genContent(index?._id, lang);
                data.push(info);
            }
        }
        return {
            count: dataList?.count,
            items: data
        };
    }
    async update(id, update_dto) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const tour = await this.main_repository.update(id, update_dto);
            await this.cacheService.del(`home-setting`);
            return await this.genContent(tour._id, lang);
        }
        catch (error) {
            throw error;
        }
    }
    async findOne(id) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            return await this.genContent(id, lang);
        }
        catch (error) {
            throw error;
        }
    }
    async serviceGetSetting(id) {
        return this.main_repository.findOneById(id);
    }
    async genContent(id, lang) {
        const tour_before = await this.main_repository.findOneById(id);
        return tour_before;
    }
};
exports.SettingService = SettingService;
exports.SettingService = SettingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SettingRepositoryInterface')),
    __param(1, (0, common_1.Inject)('ToursRepositoryInterface')),
    __param(6, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, Object, config_1.ConfigService,
        curency_service_1.CurencyService,
        tour_price_service_1.TourPriceService,
        weather_service_1.ToursWeatherService,
        cache_manager_1.Cache])
], SettingService);
//# sourceMappingURL=setting.service.js.map