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
exports.TourServiceSchemaFactory = exports.TourServiceSchema = exports.TourService = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../../shared/base/base.entity");
class ContentEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, unit: { required: true, type: () => String } };
    }
}
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: String
    }),
    __metadata("design:type", String)
], ContentEntity.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: String
    }),
    __metadata("design:type", String)
], ContentEntity.prototype, "unit", void 0);
let TourService = class TourService extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => Object }, price: { required: true, type: () => Number }, tourId: { required: true, type: () => Object } };
    }
};
exports.TourService = TourService;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], TourService.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], TourService.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: 'Tour',
    }),
    __metadata("design:type", Object)
], TourService.prototype, "tourId", void 0);
exports.TourService = TourService = __decorate([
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
], TourService);
exports.TourServiceSchema = mongoose_1.SchemaFactory.createForClass(TourService);
exports.TourServiceSchema.index({ tourId: -1 });
const TourServiceSchemaFactory = () => {
    const tour_schema = exports.TourServiceSchema;
    tour_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return tour_schema;
};
exports.TourServiceSchemaFactory = TourServiceSchemaFactory;
//# sourceMappingURL=tour.service.entity.js.map