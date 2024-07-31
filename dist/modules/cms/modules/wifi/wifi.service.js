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
exports.WifiService = void 0;
const base_abstract_service_1 = require("../../../shared/services/base.abstract.service");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
let WifiService = class WifiService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, configService, cacheService) {
        super(main_repository);
        this.main_repository = main_repository;
        this.configService = configService;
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
        return dataList;
    }
    async createModify(create_dto, user) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const tour = await this.main_repository.create(create_dto);
            return this.main_repository.findOneById(tour._id);
        }
        catch (error) {
            throw error;
        }
    }
    async update(id, update_dto) {
        try {
            await this.main_repository.update(id, update_dto);
            return this.main_repository.findOneById(id);
        }
        catch (error) {
            throw error;
        }
    }
    async findOne(id) {
        try {
            return this.main_repository.findOneById(id);
        }
        catch (error) {
            throw error;
        }
    }
    async remove(id) {
        try {
            return this.main_repository.softDelete(id);
        }
        catch (error) {
            throw error;
        }
    }
};
exports.WifiService = WifiService;
exports.WifiService = WifiService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('WifiRepositoryInterface')),
    __param(2, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, config_1.ConfigService,
        cache_manager_1.Cache])
], WifiService);
//# sourceMappingURL=wifi.service.js.map