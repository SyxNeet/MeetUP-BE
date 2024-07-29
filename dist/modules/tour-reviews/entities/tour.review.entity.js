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
exports.TourReviewSchemaFactory = exports.TourReviewSchema = exports.TourReview = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../../shared/base/base.entity");
const class_transformer_1 = require("class-transformer");
const tour_entity_1 = require("../../shared/entities/tour.entity");
const user_entity_1 = require("../../shared/entities/user.entity");
class ContentEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String } };
    }
}
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: String
    }),
    __metadata("design:type", String)
], ContentEntity.prototype, "name", void 0);
let TourReview = class TourReview extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { tourId: { required: true, type: () => Object }, userId: { required: true, type: () => Object }, name: { required: true, type: () => String }, description: { required: true, type: () => String }, rate: { required: true, type: () => Number }, tour_guide: { required: true, type: () => Number }, food: { required: true, type: () => Number }, accommodation: { required: true, type: () => Number }, activities: { required: true, type: () => Number } };
    }
};
exports.TourReview = TourReview;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: tour_entity_1.Tour.name,
    }),
    __metadata("design:type", Object)
], TourReview.prototype, "tourId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    (0, class_transformer_1.Type)(() => user_entity_1.User),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", Object)
], TourReview.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourReview.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourReview.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], TourReview.prototype, "rate", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], TourReview.prototype, "tour_guide", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], TourReview.prototype, "food", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], TourReview.prototype, "accommodation", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], TourReview.prototype, "activities", void 0);
exports.TourReview = TourReview = __decorate([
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
], TourReview);
exports.TourReviewSchema = mongoose_1.SchemaFactory.createForClass(TourReview);
exports.TourReviewSchema.index({ tourId: -1 });
const TourReviewSchemaFactory = () => {
    const tour_schema = exports.TourReviewSchema;
    tour_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return tour_schema;
};
exports.TourReviewSchemaFactory = TourReviewSchemaFactory;
//# sourceMappingURL=tour.review.entity.js.map