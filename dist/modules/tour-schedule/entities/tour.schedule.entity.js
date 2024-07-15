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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourScheduleSchemaFactory = exports.TourScheduleSchema = exports.TourSchedule = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const files_entity_1 = require("../../files/entities/files.entity");
let TourSchedule = class TourSchedule extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => Object }, slug: { required: true, type: () => String }, images: { required: true, type: () => [require("../../files/entities/files.entity").Files] }, transport: { required: true, type: () => [String] }, hotel: { required: true, type: () => Object }, tourId: { required: true, type: () => Object } };
    }
};
exports.TourSchedule = TourSchedule;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], TourSchedule.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourSchedule.prototype, "slug", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: files_entity_1.Files.name,
                autopopulate: true,
            }
        ]
    }),
    __metadata("design:type", Array)
], TourSchedule.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], TourSchedule.prototype, "transport", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.default.Schema.Types.Mixed }),
    __metadata("design:type", Object)
], TourSchedule.prototype, "hotel", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: 'Tour',
    }),
    __metadata("design:type", Object)
], TourSchedule.prototype, "tourId", void 0);
exports.TourSchedule = TourSchedule = __decorate([
    (0, mongoose_1.Schema)({
        timestamps: {
            createdAt: 'created_at',
            updatedAt: 'updated_at',
        },
        toJSON: {
            getters: true,
            virtuals: true,
        },
    })
], TourSchedule);
exports.TourScheduleSchema = mongoose_1.SchemaFactory.createForClass(TourSchedule);
exports.TourScheduleSchema.index({ tourId: -1 });
const TourScheduleSchemaFactory = () => {
    const tour_schema = exports.TourScheduleSchema;
    tour_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return tour_schema;
};
exports.TourScheduleSchemaFactory = TourScheduleSchemaFactory;
//# sourceMappingURL=tour.schedule.entity.js.map