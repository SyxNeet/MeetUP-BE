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
exports.NewSchemaFactory = exports.NewSchema = exports.New = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../base/base.entity");
const files_entity_1 = require("../../files/entities/files.entity");
const categories_entity_1 = require("./categories.entity");
const location_entity_1 = require("./location.entity");
class TotalPrice {
    static _OPENAPI_METADATA_FACTORY() {
        return { total: { required: true, type: () => Number }, total_cost: { required: true, type: () => Number }, total_convert_vn: { required: true, type: () => Number }, discount: { required: true, type: () => Number } };
    }
}
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        default: 0,
        type: Number
    }),
    __metadata("design:type", Number)
], TotalPrice.prototype, "total", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: 0,
        type: Number
    }),
    __metadata("design:type", Number)
], TotalPrice.prototype, "total_cost", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: 0,
        type: Number
    }),
    __metadata("design:type", Number)
], TotalPrice.prototype, "total_convert_vn", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        default: 0,
        type: Number
    }),
    __metadata("design:type", Number)
], TotalPrice.prototype, "discount", void 0);
class LineItem {
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: true, type: () => String }, item_id: { required: true, type: () => String } };
    }
}
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: String
    }),
    __metadata("design:type", String)
], LineItem.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.SchemaTypes.ObjectId
    }),
    __metadata("design:type", String)
], LineItem.prototype, "item_id", void 0);
class ExtensionLineItem {
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: true, type: () => String }, item_id: { required: true, type: () => String } };
    }
}
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: String
    }),
    __metadata("design:type", String)
], ExtensionLineItem.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.SchemaTypes.ObjectId
    }),
    __metadata("design:type", String)
], ExtensionLineItem.prototype, "item_id", void 0);
let New = class New extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => Object }, images: { required: true, type: () => require("../../files/entities/files.entity").Files }, timeStart: { required: true, type: () => Date }, timeEnd: { required: true, type: () => Date }, isFullDay: { required: true, type: () => Boolean }, is_active: { required: true, type: () => Boolean }, locationId: { required: true, type: () => [require("./location.entity").Location] }, categoryId: { required: true, type: () => require("./categories.entity").Category } };
    }
};
exports.New = New;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], New.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: files_entity_1.Files.name,
        autopopulate: true,
    }),
    __metadata("design:type", files_entity_1.Files)
], New.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Date,
    }),
    __metadata("design:type", Date)
], New.prototype, "timeStart", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Date,
    }),
    __metadata("design:type", Date)
], New.prototype, "timeEnd", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: true,
        required: true
    }),
    __metadata("design:type", Boolean)
], New.prototype, "isFullDay", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: true,
        required: true
    }),
    __metadata("design:type", Boolean)
], New.prototype, "is_active", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: location_entity_1.Location.name,
                autopopulate: true,
            }
        ]
    }),
    __metadata("design:type", Array)
], New.prototype, "locationId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: categories_entity_1.Category.name,
        autopopulate: true,
    }),
    __metadata("design:type", categories_entity_1.Category)
], New.prototype, "categoryId", void 0);
exports.New = New = __decorate([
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
], New);
exports.NewSchema = mongoose_1.SchemaFactory.createForClass(New);
exports.NewSchema.index({ localtionId: -1 });
exports.NewSchema.index({ categoryId: -1 });
const NewSchemaFactory = () => {
    const main_schema = exports.NewSchema;
    return main_schema;
};
exports.NewSchemaFactory = NewSchemaFactory;
//# sourceMappingURL=new.entity.js.map