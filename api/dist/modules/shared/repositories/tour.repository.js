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
exports.TourRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_abstract_repository_1 = require("./base.abstract.repository");
const tour_entity_1 = require("../../tours/entities/tour.entity");
let TourRepository = class TourRepository extends base_abstract_repository_1.BaseRepositoryAbstract {
    constructor(tour_model) {
        super(tour_model);
        this.tour_model = tour_model;
    }
    async findAllWithSubFields(condition, projection, populate) {
        const [count, items] = await Promise.all([
            this.tour_model.countDocuments({ ...condition, deleted_at: null }),
            this.tour_model
                .find({ ...condition, deleted_at: null }, projection)
                .populate(populate),
        ]);
        return {
            count,
            items,
        };
    }
    async getUserWithRole(user_id) {
        return await this.tour_model
            .findById(user_id, '-password');
    }
    async updateMo(id, dto) {
        await this.tour_model
            .updateOne({ _id: id, deleted_at: null }, dto)
            .exec();
        return await this.tour_model.findById(id).exec();
    }
    async findAllApp(condition, projection, options) {
        const [count, items] = await Promise.all([
            this.tour_model.countDocuments({ ...condition, deleted_at: null }),
            this.tour_model.find({ ...condition, deleted_at: null }, projection, options),
        ]);
        return {
            count,
            items,
        };
    }
};
exports.TourRepository = TourRepository;
exports.TourRepository = TourRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(tour_entity_1.Tour.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TourRepository);
//# sourceMappingURL=tour.repository.js.map