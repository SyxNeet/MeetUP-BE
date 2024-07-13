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
exports.FlashCardSchema = exports.FlashCard = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const user_entity_1 = require("../../shared/entities/user.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
let FlashCard = class FlashCard extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { vocabulary: { required: true, type: () => String }, image: { required: true, type: () => String }, definition: { required: true, type: () => String }, meaning: { required: true, type: () => String }, pronunciation: { required: false, type: () => String }, examples: { required: true, type: () => [String] }, is_public: { required: true, type: () => Boolean }, user: { required: true, type: () => require("../../shared/entities/user.entity").User }, topics: { required: true, type: () => [require("../../topics/entities/topic.entity").Topic] } };
    }
};
exports.FlashCard = FlashCard;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], FlashCard.prototype, "vocabulary", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], FlashCard.prototype, "image", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], FlashCard.prototype, "definition", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], FlashCard.prototype, "meaning", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], FlashCard.prototype, "pronunciation", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: [], type: [String] }),
    __metadata("design:type", Array)
], FlashCard.prototype, "examples", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], FlashCard.prototype, "is_public", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }),
    __metadata("design:type", user_entity_1.User)
], FlashCard.prototype, "user", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Topic' }] }),
    __metadata("design:type", Array)
], FlashCard.prototype, "topics", void 0);
exports.FlashCard = FlashCard = __decorate([
    (0, mongoose_1.Schema)({
        collection: 'flash-cards',
    })
], FlashCard);
exports.FlashCardSchema = mongoose_1.SchemaFactory.createForClass(FlashCard);
//# sourceMappingURL=flash-card.entity.js.map