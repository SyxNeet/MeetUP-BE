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
exports.ToursService = void 0;
const common_1 = require("@nestjs/common");
const base_abstract_service_1 = require("../../services/base/base.abstract.service");
let ToursService = class ToursService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(tour_repository) {
        super(tour_repository);
        this.tour_repository = tour_repository;
    }
    async findAll(filter, projection) {
        return await this.tour_repository.findAllWithSubFields(filter, projection, ['role']);
    }
    async create(create_dto) {
        const tour = await this.tour_repository.create({
            ...create_dto,
        });
        return tour;
    }
};
exports.ToursService = ToursService;
exports.ToursService = ToursService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __metadata("design:paramtypes", [Object])
], ToursService);
//# sourceMappingURL=tours.service.js.map