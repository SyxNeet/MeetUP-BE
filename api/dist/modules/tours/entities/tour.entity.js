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
exports.TourSchemaFactory = exports.TourSchema = exports.Tour = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const images_schema_1 = require("../../../schemas/images.schema");
const lang_schame_1 = require("../../../schemas/lang.schame");
const tour_type_entity_1 = require("../../tour-type/entities/tour.type.entity");
const travel_type_schema_1 = require("../../../schemas/travel.type.schema");
const tour_price_schema_1 = require("./tour.price.schema");
const tour_schedule_schema_1 = require("./tour.schedule.schema");
const base_entity_1 = require("../../shared/base/base.entity");
const user_entity_1 = require("../../users/entities/user.entity");
let Tour = class Tour extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { slug: { required: true, type: () => String }, location_go: { required: true, type: () => String }, destination: { required: true, type: () => String }, max_client: { required: true, type: () => Number }, min_client: { required: true, type: () => Number }, lang: { required: true, type: () => [require("../../../schemas/lang.schame").Lang] }, accept_cancel: { required: true, type: () => Object }, cancel_before_day: { required: true, type: () => Object }, video: { required: true, type: () => Object }, images: { required: true, type: () => [require("../../../schemas/images.schema").Image] }, type: { required: true, type: () => require("../../tour-type/entities/tour.type.entity").TourType }, travel_type: { required: true, type: () => require("../../../schemas/travel.type.schema").TravelType }, utilitiesIncluded: { required: true, type: () => [Object] }, exclusionUtility: { required: true, type: () => [Object] }, price: { required: true, type: () => [require("./tour.price.schema").TourPrice] }, schedule: { required: true, type: () => [require("./tour.schedule.schema").TourSchedule] }, highlight: { required: true, type: () => [require("./tour.highlight.schema").TourHighlight] }, author: { required: true, type: () => require("../../users/entities/user.entity").User } };
    }
};
exports.Tour = Tour;
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tour.prototype, "slug", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tour.prototype, "location_go", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tour.prototype, "destination", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Tour.prototype, "max_client", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Tour.prototype, "min_client", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: lang_schame_1.Lang.name,
            }
        ]
    }),
    __metadata("design:type", Array)
], Tour.prototype, "lang", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Boolean)
], Tour.prototype, "accept_cancel", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Tour.prototype, "cancel_before_day", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tour.prototype, "video", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: images_schema_1.Image.name,
            }
        ]
    }),
    __metadata("design:type", Array)
], Tour.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: tour_type_entity_1.TourType.name,
    }),
    __metadata("design:type", tour_type_entity_1.TourType)
], Tour.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: travel_type_schema_1.TravelType.name,
    }),
    __metadata("design:type", travel_type_schema_1.TravelType)
], Tour.prototype, "travel_type", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], Tour.prototype, "utilitiesIncluded", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], Tour.prototype, "exclusionUtility", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: tour_price_schema_1.TourPrice.name,
            }
        ]
    }),
    __metadata("design:type", Array)
], Tour.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: tour_schedule_schema_1.TourSchedule.name,
            }
        ]
    }),
    __metadata("design:type", Array)
], Tour.prototype, "schedule", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: images_schema_1.Image.name,
            }
        ]
    }),
    __metadata("design:type", Array)
], Tour.prototype, "highlight", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    __metadata("design:type", user_entity_1.User)
], Tour.prototype, "author", void 0);
exports.Tour = Tour = __decorate([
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
], Tour);
exports.TourSchema = mongoose_1.SchemaFactory.createForClass(Tour);
const TourSchemaFactory = () => {
    const tour_schema = exports.TourSchema;
    tour_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return tour_schema;
};
exports.TourSchemaFactory = TourSchemaFactory;
//# sourceMappingURL=tour.entity.js.map