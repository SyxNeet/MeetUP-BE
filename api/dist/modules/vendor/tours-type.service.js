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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToursTypeService = void 0;
const common_1 = require("@nestjs/common");
const tour_type_entity_1 = require("./entities/tour.type.entity");
const tour_type_interface_1 = require("./interfaces/tour-type.interface");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const common_type_1 = require("../shared/types/common.type");
let ToursTypeService = class ToursTypeService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
    }
    async create(create_dto) {
        try {
            const tour = await this.main_repository.create(create_dto);
            return tour;
        }
        catch (error) {
            throw error;
        }
    }
    async update_by(id, update_dto, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new tour_type_entity_1.TourType();
            tour_check.author = tour.author;
            if (ability.can(common_type_1.Action.Update, tour_check)) {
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
            const tour_check = new tour_type_entity_1.TourType();
            tour_check.author = tour.author;
            if (ability.can(common_type_1.Action.Delete, tour_check)) {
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
            const tour_check = new tour_type_entity_1.TourType();
            tour_check.author = tour.author;
            if (ability.can(common_type_1.Action.PerDelete, tour_check)) {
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
};
exports.ToursTypeService = ToursTypeService;
exports.ToursTypeService = ToursTypeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('TourTypeRepositoryInterface')),
    __metadata("design:paramtypes", [typeof (_a = typeof tour_type_interface_1.TourTypeRepositoryInterface !== "undefined" && tour_type_interface_1.TourTypeRepositoryInterface) === "function" ? _a : Object, casl_ability_factory_1.CaslAbilityFactory])
], ToursTypeService);
//# sourceMappingURL=tours-type.service.js.map