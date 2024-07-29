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
exports.TourContentSchemaFactory = exports.TourContentSchema = exports.TourContent = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const lang_entity_1 = require("../../langs/entities/lang.entity");
const tour_entity_1 = require("../../shared/entities/tour.entity");
let TourContent = class TourContent extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, description: { required: true, type: () => String }, content: { required: true, type: () => String }, lang: { required: true, type: () => String }, highlight: { required: true, type: () => [String] }, tourId: { required: true, type: () => Object } };
    }
};
exports.TourContent = TourContent;
__decorate([
    (0, mongoose_1.Prop)({
        required: true
    }),
    __metadata("design:type", String)
], TourContent.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourContent.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourContent.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        ref: lang_entity_1.Lang.name,
        localField: '_id',
        foreignField: 'name',
        required: true
    }),
    __metadata("design:type", String)
], TourContent.prototype, "lang", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], TourContent.prototype, "highlight", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: tour_entity_1.Tour.name,
        required: true
    }),
    __metadata("design:type", Object)
], TourContent.prototype, "tourId", void 0);
exports.TourContent = TourContent = __decorate([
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
], TourContent);
exports.TourContentSchema = mongoose_1.SchemaFactory.createForClass(TourContent);
exports.TourContentSchema.index({ tourId: -1, lang: -1 }, { unique: true });
const TourContentSchemaFactory = () => {
    const tour_schema = exports.TourContentSchema;
    tour_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return tour_schema;
};
exports.TourContentSchemaFactory = TourContentSchemaFactory;
//# sourceMappingURL=tour.content.entity.js.map