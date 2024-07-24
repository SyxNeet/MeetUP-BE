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
exports.GiftSchemaFactory = exports.GiftSchema = exports.Gift = void 0;
const openapi = require("@nestjs/swagger");
const files_entity_1 = require("../../files/entities/files.entity");
const base_entity_1 = require("../base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
const location_entity_1 = require("./location.entity");
const tour_entity_1 = require("../../tours/entities/tour.entity");
let Gift = class Gift extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => Object }, price: { required: true, type: () => Number }, tourId: { required: true, type: () => [require("../../tours/entities/tour.entity").Tour] }, locationId: { required: true, type: () => [require("./location.entity").Location] }, images: { required: true, type: () => [require("../../files/entities/files.entity").Files] } };
    }
};
exports.Gift = Gift;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], Gift.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Number,
        required: true
    }),
    __metadata("design:type", Number)
], Gift.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: tour_entity_1.Tour.name,
                autopopulate: true,
            }
        ]
    }),
    __metadata("design:type", Array)
], Gift.prototype, "tourId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: location_entity_1.Location.name,
                autopopulate: true,
            }
        ]
    }),
    __metadata("design:type", Array)
], Gift.prototype, "locationId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose.SchemaTypes.ObjectId,
                ref: files_entity_1.Files.name,
                autopopulate: true,
            }
        ]
    }),
    __metadata("design:type", Array)
], Gift.prototype, "images", void 0);
exports.Gift = Gift = __decorate([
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
], Gift);
exports.GiftSchema = mongoose_1.SchemaFactory.createForClass(Gift);
exports.GiftSchema.index({ tourId: -1 });
const GiftSchemaFactory = () => {
    const main_schema = exports.GiftSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.GiftSchemaFactory = GiftSchemaFactory;
//# sourceMappingURL=gift.entity.js.map