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
const files_entity_1 = require("../../files/entities/files.entity");
const base_entity_1 = require("../base/base.entity");
const vendor_entity_1 = require("../../vendor/entities/vendor.entity");
const mongoose_1 = require("@nestjs/mongoose");
const class_transformer_1 = require("class-transformer");
const mongoose_2 = require("mongoose");
const lang_entity_1 = require("../../langs/entities/lang.entity");
const tour_type_entity_1 = require("../../tour-type/entities/tour.type.entity");
const travel_type_entity_1 = require("../../travel-type/entities/travel.type.entity");
const user_entity_1 = require("./user.entity");
let Tour = class Tour extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { slug: { required: true, type: () => String }, location_go: { required: true, type: () => [Object] }, destination: { required: true, type: () => Object }, max_client: { required: true, type: () => Number }, min_client: { required: true, type: () => Number }, numberOfDays: { required: true, type: () => Number }, numberOfNights: { required: true, type: () => Number }, sale_price: { required: true, type: () => Number }, price: { required: true, type: () => Number }, regular_price: { required: true, type: () => String }, lang: { required: true, type: () => [String] }, langs: { required: true, type: () => [String] }, accept_cancel: { required: true, type: () => Boolean }, cancel_before_day: { required: true, type: () => Number }, video: { required: true, type: () => String }, shortVideo: { required: true, type: () => [require("../../files/entities/files.entity").Files] }, images: { required: true, type: () => [require("../../files/entities/files.entity").Files] }, type: { required: true, type: () => require("../../tour-type/entities/tour.type.entity").TourType }, travel_type: { required: true, type: () => [require("../../travel-type/entities/travel.type.entity").TravelType] }, infoOther: { required: true, type: () => Object }, utilitiesIncluded: { required: true, type: () => [String] }, exclusionUtility: { required: true, type: () => [String] }, is_active: { required: true, type: () => Boolean }, content: { required: true, type: () => Object }, author: { required: true, type: () => require("./user.entity").User }, vendorId: { required: true, type: () => require("../../vendor/entities/vendor.entity").Vendor }, startDayRelay: { required: true, type: () => [String] }, video_url: { required: true, type: () => String }, google_map_url: { required: true, type: () => Object }, trip_advisor_url: { required: true, type: () => String }, commission_firstdeal: { required: true, type: () => Number }, commission: { required: true, type: () => Number }, rate: { required: true, type: () => Number }, countReview: { required: true, type: () => Number }, extra_service: { required: true, type: () => [Object] }, trip_advisor_data: { required: true, type: () => Object }, google_review_data: { required: true, type: () => Object }, status: { required: true, type: () => Boolean }, is_hot: { required: true, type: () => Boolean }, widget_url: { required: true, type: () => String } };
    }
};
exports.Tour = Tour;
__decorate([
    (0, mongoose_1.Prop)({
        required: true
    }),
    __metadata("design:type", String)
], Tour.prototype, "slug", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Array)
], Tour.prototype, "location_go", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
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
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Tour.prototype, "numberOfDays", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Tour.prototype, "numberOfNights", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Tour.prototype, "sale_price", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Tour.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tour.prototype, "regular_price", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    (0, class_transformer_1.Exclude)(),
    __metadata("design:type", Array)
], Tour.prototype, "lang", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => lang_entity_1.Lang),
    __metadata("design:type", Array)
], Tour.prototype, "langs", void 0);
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
                ref: files_entity_1.Files.name,
                autopopulate: true,
            }
        ]
    }),
    __metadata("design:type", Array)
], Tour.prototype, "shortVideo", void 0);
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
], Tour.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: tour_type_entity_1.TourType.name,
        autopopulate: true,
    }),
    __metadata("design:type", tour_type_entity_1.TourType)
], Tour.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: travel_type_entity_1.TravelType.name,
                autopopulate: true,
            }
        ]
    }),
    (0, class_transformer_1.Type)(() => travel_type_entity_1.TravelType),
    __metadata("design:type", Array)
], Tour.prototype, "travel_type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], Tour.prototype, "infoOther", void 0);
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
        type: Boolean,
        default: true,
        required: true
    }),
    __metadata("design:type", Boolean)
], Tour.prototype, "is_active", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], Tour.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    (0, class_transformer_1.Type)(() => user_entity_1.User),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", user_entity_1.User)
], Tour.prototype, "author", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: vendor_entity_1.Vendor.name,
        autopopulate: true,
    }),
    (0, class_transformer_1.Type)(() => vendor_entity_1.Vendor),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", vendor_entity_1.Vendor)
], Tour.prototype, "vendorId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], Tour.prototype, "startDayRelay", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tour.prototype, "video_url", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], Tour.prototype, "google_map_url", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tour.prototype, "trip_advisor_url", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], Tour.prototype, "commission_firstdeal", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], Tour.prototype, "commission", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: 4.9,
        type: Number
    }),
    __metadata("design:type", Number)
], Tour.prototype, "rate", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: 0,
        type: Number
    }),
    __metadata("design:type", Number)
], Tour.prototype, "countReview", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], Tour.prototype, "extra_service", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], Tour.prototype, "trip_advisor_data", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], Tour.prototype, "google_review_data", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], Tour.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: false
    }),
    __metadata("design:type", Boolean)
], Tour.prototype, "is_hot", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tour.prototype, "widget_url", void 0);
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
exports.TourSchema.virtual('langs', {
    ref: lang_entity_1.Lang.name,
    localField: 'lang',
    foreignField: 'slug',
    autopopulate: true,
});
const TourSchemaFactory = () => {
    const tour_schema = exports.TourSchema;
    return tour_schema;
};
exports.TourSchemaFactory = TourSchemaFactory;
//# sourceMappingURL=tour.entity.js.map