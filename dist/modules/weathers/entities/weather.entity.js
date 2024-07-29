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
exports.TourWeatherSchemaFactory = exports.TourWeatherSchema = exports.TourWeather = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const tour_entity_1 = require("../../shared/entities/tour.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let TourWeather = class TourWeather extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { tourId: { required: true, type: () => Object }, temperature: { required: true, type: () => String }, min: { required: true, type: () => String }, max: { required: true, type: () => String }, temp: { required: true, type: () => Object }, feels_like: { required: true, type: () => Object }, main: { required: true, type: () => String }, description: { required: true, type: () => String }, day: { required: true, type: () => String }, time: { required: true, type: () => Number }, icon: { required: true, type: () => String } };
    }
};
exports.TourWeather = TourWeather;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: tour_entity_1.Tour.name,
    }),
    __metadata("design:type", Object)
], TourWeather.prototype, "tourId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourWeather.prototype, "temperature", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourWeather.prototype, "min", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourWeather.prototype, "max", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], TourWeather.prototype, "temp", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], TourWeather.prototype, "feels_like", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourWeather.prototype, "main", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourWeather.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourWeather.prototype, "day", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], TourWeather.prototype, "time", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourWeather.prototype, "icon", void 0);
exports.TourWeather = TourWeather = __decorate([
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
], TourWeather);
exports.TourWeatherSchema = mongoose_1.SchemaFactory.createForClass(TourWeather);
exports.TourWeatherSchema.index({ tourId: -1 });
const TourWeatherSchemaFactory = () => {
    const tour_schema = exports.TourWeatherSchema;
    tour_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return tour_schema;
};
exports.TourWeatherSchemaFactory = TourWeatherSchemaFactory;
//# sourceMappingURL=weather.entity.js.map