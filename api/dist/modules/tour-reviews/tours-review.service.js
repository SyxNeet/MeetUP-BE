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
exports.ToursReviewService = void 0;
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const common_type_1 = require("../shared/types/common.type");
const common_1 = require("@nestjs/common");
let ToursReviewService = class ToursReviewService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
    }
    async createAuth(create_dto, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.create(create_dto);
            if (ability.can(common_type_1.Action.Update, tour)) {
                return tour;
            }
            else {
                throw new common_1.BadRequestException('Wrong permission!!', 'not-permission');
            }
        }
        catch (error) {
            throw error;
        }
    }
    async update_by(id, update_dto, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            if (ability.can(common_type_1.Action.Update, tour)) {
                return this.main_repository.update(id, update_dto);
            }
            else {
                throw new common_1.BadRequestException('Wrong permission!!', 'not-permission');
            }
        }
        catch (error) {
            throw error;
        }
    }
    async delete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            if (ability.can(common_type_1.Action.Delete, tour)) {
                return this.main_repository.softDelete(id);
            }
            else {
                throw new common_1.BadRequestException('Wrong permission!!', 'not-permission');
            }
        }
        catch (error) {
            throw error;
        }
    }
    async permanentlyDelete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            if (ability.can(common_type_1.Action.PerDelete, tour)) {
                return this.main_repository.permanentlyDelete(id);
            }
            else {
                throw new common_1.BadRequestException('Wrong permission!!', 'not-permission');
            }
        }
        catch (error) {
            throw error;
        }
    }
    async findOverviewByTourId(id, options) {
        console.log(id);
        return this.main_repository.findAll({ tourId: id }, null, options);
    }
};
exports.ToursReviewService = ToursReviewService;
exports.ToursReviewService = ToursReviewService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('TourReviewRepositoryInterface')),
    __metadata("design:paramtypes", [Object, casl_ability_factory_1.CaslAbilityFactory])
], ToursReviewService);
//# sourceMappingURL=tours-review.service.js.map