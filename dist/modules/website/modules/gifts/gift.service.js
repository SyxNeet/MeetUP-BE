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
exports.AppGiftService = void 0;
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const curency_service_1 = require("../../../curency/curency.service");
const res_gift_1 = require("./dto/res.gift");
const tour_service_1 = require("../tours/tour.service");
let AppGiftService = class AppGiftService {
    constructor(main_repository, configService, curency_service, tour_service, cacheService) {
        this.main_repository = main_repository;
        this.configService = configService;
        this.curency_service = curency_service;
        this.tour_service = tour_service;
        this.cacheService = cacheService;
    }
    async getGiftFilter(query, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, ...filter } = query;
        let reSearch = {};
        if (query?.locationId) {
            reSearch.locationId = query?.locationId;
        }
        let options = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
            sort: {
                updated_at: -1,
            }
        };
        const data = await this.main_repository.findAll(reSearch, null, options);
        return {
            count: data.count,
            items: data.items.map(i => new res_gift_1.ResGiftByTourId(i, lang, default_lang, {
                curency: curency_setting,
            })),
        };
    }
    async serviceGetTourByGift(id, query, other) {
        const { curency, user } = other;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { limit, ...filter } = query;
        const data = await this.main_repository.findOneById(id);
        let listTour = [];
        for await (const item of data?.tourId) {
            const content = await this.tour_service.genContent(item, {
                curency,
                user
            });
            listTour.push(content);
        }
        return {
            count: data?.tourId ? data?.tourId.length : 0,
            data: listTour
        };
    }
};
exports.AppGiftService = AppGiftService;
exports.AppGiftService = AppGiftService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('GiftRepositoryInterface')),
    __param(4, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, config_1.ConfigService,
        curency_service_1.CurencyService,
        tour_service_1.WebTourService, Object])
], AppGiftService);
//# sourceMappingURL=gift.service.js.map