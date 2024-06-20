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
exports.OtpSchema = exports.Otp = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
let Otp = class Otp extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { phone: { required: true, type: () => String }, otp: { required: true, type: () => String }, day: { required: true, type: () => String }, status: { required: true, type: () => Boolean } };
    }
};
exports.Otp = Otp;
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
    }),
    __metadata("design:type", String)
], Otp.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
    }),
    __metadata("design:type", String)
], Otp.prototype, "otp", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
    }),
    __metadata("design:type", String)
], Otp.prototype, "day", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Boolean
    }),
    __metadata("design:type", Boolean)
], Otp.prototype, "status", void 0);
exports.Otp = Otp = __decorate([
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
], Otp);
exports.OtpSchema = mongoose_1.SchemaFactory.createForClass(Otp);
exports.OtpSchema.index({ phone: -1, day: -1 });
exports.OtpSchema.index({ phone: -1 });
//# sourceMappingURL=otp.entity.js.map