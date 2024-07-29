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
exports.BookmarkSchema = exports.Bookmark = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const user_entity_1 = require("../../shared/entities/user.entity");
const tour_entity_1 = require("../../shared/entities/tour.entity");
const mongoose_1 = require("@nestjs/mongoose");
const class_transformer_1 = require("class-transformer");
const mongoose = require("mongoose");
let Bookmark = class Bookmark extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { product_id: { required: true, type: () => Object }, customer_id: { required: true, type: () => Object } };
    }
};
exports.Bookmark = Bookmark;
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose.SchemaTypes.ObjectId,
        ref: tour_entity_1.Tour.name,
        autopopulate: true,
    }),
    __metadata("design:type", Object)
], Bookmark.prototype, "product_id", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    (0, class_transformer_1.Type)(() => user_entity_1.User),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", Object)
], Bookmark.prototype, "customer_id", void 0);
exports.Bookmark = Bookmark = __decorate([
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
], Bookmark);
exports.BookmarkSchema = mongoose_1.SchemaFactory.createForClass(Bookmark);
exports.BookmarkSchema.index({ product_id: -1, customer_id: -1 }, { unique: true });
exports.BookmarkSchema.index({ customer_id: -1 });
//# sourceMappingURL=bookmark.entity.js.map