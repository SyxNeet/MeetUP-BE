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
exports.CollectionSchema = exports.Collection = exports.COLLECTION_LEVEL = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const user_entity_1 = require("../../shared/entities/user.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
var COLLECTION_LEVEL;
(function (COLLECTION_LEVEL) {
    COLLECTION_LEVEL["EASY"] = "easy";
    COLLECTION_LEVEL["MEDIUM"] = "medium";
    COLLECTION_LEVEL["HARD"] = "hard";
    COLLECTION_LEVEL["CHAOS"] = "chaos";
})(COLLECTION_LEVEL || (exports.COLLECTION_LEVEL = COLLECTION_LEVEL = {}));
let Collection = class Collection extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, description: { required: true, type: () => String }, level: { required: true, enum: require("./collection.entity").COLLECTION_LEVEL }, order: { required: true, type: () => Number }, image: { required: true, type: () => String }, total_flash_cards: { required: true, type: () => Number }, is_public: { required: true, type: () => Boolean }, user: { required: true, type: () => require("../../shared/entities/user.entity").User } };
    }
};
exports.Collection = Collection;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Collection.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Collection.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: COLLECTION_LEVEL.EASY, enum: COLLECTION_LEVEL }),
    __metadata("design:type", String)
], Collection.prototype, "level", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Collection.prototype, "order", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Collection.prototype, "image", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], Collection.prototype, "total_flash_cards", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], Collection.prototype, "is_public", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }),
    __metadata("design:type", user_entity_1.User)
], Collection.prototype, "user", void 0);
exports.Collection = Collection = __decorate([
    (0, mongoose_1.Schema)()
], Collection);
exports.CollectionSchema = mongoose_1.SchemaFactory.createForClass(Collection);
//# sourceMappingURL=collection.entity.js.map