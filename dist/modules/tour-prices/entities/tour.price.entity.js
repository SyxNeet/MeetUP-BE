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
exports.TourPriceSchemaFactory = exports.TourPriceSchema = exports.TourPrice = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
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
let TourPrice = class TourPrice extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => Object }, price: { required: true, type: () => Number }, tourId: { required: true, type: () => Object }, children: { required: true, type: () => Object } };
    }
};
exports.TourPrice = TourPrice;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], TourPrice.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        default: 0
    }),
    __metadata("design:type", Number)
], TourPrice.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: 'Tour',
    }),
    __metadata("design:type", Object)
], TourPrice.prototype, "tourId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], TourPrice.prototype, "children", void 0);
exports.TourPrice = TourPrice = __decorate([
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
], TourPrice);
exports.TourPriceSchema = mongoose_1.SchemaFactory.createForClass(TourPrice);
exports.TourPriceSchema.index({ tourId: -1 });
const TourPriceSchemaFactory = () => {
    const tour_schema = exports.TourPriceSchema;
    tour_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return tour_schema;
};
exports.TourPriceSchemaFactory = TourPriceSchemaFactory;
//# sourceMappingURL=tour.price.entity.js.map