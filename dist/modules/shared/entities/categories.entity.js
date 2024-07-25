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
exports.CategorySchemaFactory = exports.CategorySchema = exports.Category = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../base/base.entity");
const files_entity_1 = require("../../files/entities/files.entity");
let Category = class Category extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => Object }, images: { required: true, type: () => require("../../files/entities/files.entity").Files }, is_active: { required: true, type: () => Boolean } };
    }
};
exports.Category = Category;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], Category.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: files_entity_1.Files.name,
        autopopulate: true,
    }),
    __metadata("design:type", files_entity_1.Files)
], Category.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: true,
        required: true
    }),
    __metadata("design:type", Boolean)
], Category.prototype, "is_active", void 0);
exports.Category = Category = __decorate([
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
], Category);
exports.CategorySchema = mongoose_1.SchemaFactory.createForClass(Category);
const CategorySchemaFactory = () => {
    const main_schema = exports.CategorySchema;
    return main_schema;
};
exports.CategorySchemaFactory = CategorySchemaFactory;
//# sourceMappingURL=categories.entity.js.map