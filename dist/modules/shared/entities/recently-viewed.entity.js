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
exports.RecentlViewedSchemaFactory = exports.RecentlViewedSchema = exports.RecentlViewed = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_entity_1 = require("./user.entity");
const class_transformer_1 = require("class-transformer");
const base_entity_1 = require("../base/base.entity");
const tour_entity_1 = require("../../tours/entities/tour.entity");
let RecentlViewed = class RecentlViewed extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { tourId: { required: true, type: () => require("../../tours/entities/tour.entity").Tour }, timestamp: { required: true, type: () => Number }, userId: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.RecentlViewed = RecentlViewed;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: tour_entity_1.Tour.name,
        autopopulate: true,
    }),
    (0, class_transformer_1.Type)(() => tour_entity_1.Tour),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", tour_entity_1.Tour)
], RecentlViewed.prototype, "tourId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Number,
    }),
    __metadata("design:type", Number)
], RecentlViewed.prototype, "timestamp", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    (0, class_transformer_1.Type)(() => user_entity_1.User),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", user_entity_1.User)
], RecentlViewed.prototype, "userId", void 0);
exports.RecentlViewed = RecentlViewed = __decorate([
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
], RecentlViewed);
exports.RecentlViewedSchema = mongoose_1.SchemaFactory.createForClass(RecentlViewed);
exports.RecentlViewedSchema.index({ userId: -1 });
const RecentlViewedSchemaFactory = () => {
    const main_schema = exports.RecentlViewedSchema;
    return main_schema;
};
exports.RecentlViewedSchemaFactory = RecentlViewedSchemaFactory;
//# sourceMappingURL=recently-viewed.entity.js.map