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
exports.TourScheduleSchema = exports.TourSchedule = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const images_schema_1 = require("../../../schemas/images.schema");
const user_entity_1 = require("../../users/entities/user.entity");
let TourSchedule = class TourSchedule {
};
exports.TourSchedule = TourSchedule;
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourSchedule.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourSchedule.prototype, "slug", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourSchedule.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: images_schema_1.Image.name,
            }
        ]
    }),
    __metadata("design:type", Array)
], TourSchedule.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourSchedule.prototype, "accommodation", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], TourSchedule.prototype, "transport", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], TourSchedule.prototype, "activities", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourSchedule.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    __metadata("design:type", user_entity_1.User)
], TourSchedule.prototype, "author", void 0);
exports.TourSchedule = TourSchedule = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], TourSchedule);
exports.TourScheduleSchema = mongoose_1.SchemaFactory.createForClass(TourSchedule);
//# sourceMappingURL=tour.schedule.schema.js.map