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
exports.AppSpecialService = void 0;
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const res_special_dto_1 = require("./dto/res.special.dto");
let AppSpecialService = class AppSpecialService {
    constructor(main_repository, configService, cacheService) {
        this.main_repository = main_repository;
        this.configService = configService;
        this.cacheService = cacheService;
    }
    async serviceGetSpecialByLocation(id, query, user) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let reSearch = {
            locationId: id,
        };
        let options = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        };
        const data = await this.main_repository.findAll(reSearch, null, options);
        return {
            count: data.count,
            items: data.items.map(item => new res_special_dto_1.ResAppSpecial(item, lang, default_lang)),
        };
    }
};
exports.AppSpecialService = AppSpecialService;
exports.AppSpecialService = AppSpecialService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SpecialRepositoryInterface')),
    __param(2, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, config_1.ConfigService, Object])
], AppSpecialService);
//# sourceMappingURL=special.service.js.map