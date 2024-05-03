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
exports.TourScheduleService = void 0;
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const common_1 = require("@nestjs/common");
const base_abstract_service_1 = require("../../services/base/base.abstract.service");
const common_type_1 = require("../../types/common.type");
const tour_schedule_entity_1 = require("./entities/tour.schedule.entity");
const tour_schedule_interface_1 = require("./interfaces/tour-schedule.interface");
let TourScheduleService = class TourScheduleService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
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
            const tour_check = new tour_schedule_entity_1.TourSchedule();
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
            const tour_check = new tour_schedule_entity_1.TourSchedule();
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
            const tour_check = new tour_schedule_entity_1.TourSchedule();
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
exports.TourScheduleService = TourScheduleService;
exports.TourScheduleService = TourScheduleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('TourScheduleRepositoryInterface')),
    __metadata("design:paramtypes", [typeof (_a = typeof tour_schedule_interface_1.TourScheduleRepositoryInterface !== "undefined" && tour_schedule_interface_1.TourScheduleRepositoryInterface) === "function" ? _a : Object, casl_ability_factory_1.CaslAbilityFactory])
], TourScheduleService);
//# sourceMappingURL=tour-price.service.js.map