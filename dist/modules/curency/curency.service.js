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
exports.CurencyService = void 0;
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const common_1 = require("@nestjs/common");
const cache_manager_1 = require("@nestjs/cache-manager");
const res_curency_dto_1 = require("./dto/res.curency.dto");
let CurencyService = class CurencyService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory, cacheService) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
        this.cacheService = cacheService;
    }
    async getAll() {
        return await this.main_repository.findAllNoCount({});
    }
    async serviceFilterAll(filter, projection, options) {
        const data = await this.main_repository.findAll(filter, projection, options);
        return {
            count: data.count,
            items: data.items.map(item => new res_curency_dto_1.ResCurencyItem(item))
        };
    }
    async createBy(idTour, create_dto, user) {
        const tour = await this.main_repository.create({
            ...create_dto,
            ...{
                author: user._id
            }
        });
        return tour;
    }
    async update_by(id, update_dto, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            return this.main_repository.update(id, update_dto);
        }
        catch (error) {
            throw error;
        }
    }
    async delete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            return this.main_repository.softDelete(id);
        }
        catch (error) {
            throw error;
        }
    }
    async permanentlyDelete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            return this.main_repository.permanentlyDelete(id);
        }
        catch (error) {
            throw error;
        }
    }
    async findByLangAndTourId(idTour) {
        return await this.main_repository.findAllNoCount({
            tourId: idTour,
        });
    }
    async serviceGetOne(slug) {
        const text = slug.toUpperCase();
        const getOne = await this.cacheService.get(`curency-${text}`);
        if (getOne) {
            return getOne;
        }
        else {
            const info = await this.main_repository.findOneByCondition({ slug: text });
            if (info) {
                await this.cacheService.set(`curency-${text}`, info, 24 * 60 * 60 * 1000);
                return info;
            }
            else {
                return null;
            }
        }
    }
};
exports.CurencyService = CurencyService;
exports.CurencyService = CurencyService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('CurencyRepositoryInterface')),
    __param(2, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, casl_ability_factory_1.CaslAbilityFactory, Object])
], CurencyService);
//# sourceMappingURL=curency.service.js.map