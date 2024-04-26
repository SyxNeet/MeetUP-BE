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
exports.TourContentSchema = exports.TourContent = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const lang_schame_1 = require("../../../schemas/lang.schame");
let TourContent = class TourContent {
};
exports.TourContent = TourContent;
__decorate([
    (0, mongoose_1.Prop)(),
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
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: lang_schame_1.Lang.name,
    }),
    __metadata("design:type", lang_schame_1.Lang)
], TourContent.prototype, "lang", void 0);
exports.TourContent = TourContent = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], TourContent);
exports.TourContentSchema = mongoose_1.SchemaFactory.createForClass(TourContent);
//# sourceMappingURL=tour.content.schema.js.map