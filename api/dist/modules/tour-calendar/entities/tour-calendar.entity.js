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
exports.TourCalendarSchemaFactory = exports.TourCalendarSchema = exports.TourCalendar = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../../shared/base/base.entity");
let TourCalendar = class TourCalendar extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { day: { required: true, type: () => String }, type: { required: true, type: () => String }, tourId: { required: true, type: () => Object } };
    }
};
exports.TourCalendar = TourCalendar;
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
    }),
    __metadata("design:type", String)
], TourCalendar.prototype, "day", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
    }),
    __metadata("design:type", String)
], TourCalendar.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: 'Tour',
    }),
    __metadata("design:type", Object)
], TourCalendar.prototype, "tourId", void 0);
exports.TourCalendar = TourCalendar = __decorate([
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
], TourCalendar);
exports.TourCalendarSchema = mongoose_1.SchemaFactory.createForClass(TourCalendar);
exports.TourCalendarSchema.index({ tourId: -1 });
exports.TourCalendarSchema.index({ tourId: -1, day: -1, type: -1 }, { unique: true });
const TourCalendarSchemaFactory = () => {
    const main_schema = exports.TourCalendarSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.TourCalendarSchemaFactory = TourCalendarSchemaFactory;
//# sourceMappingURL=tour-calendar.entity.js.map