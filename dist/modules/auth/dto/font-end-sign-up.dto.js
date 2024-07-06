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
exports.FontEndSendOtpDto = exports.FontEndSignUpDto = exports.TYPEFONTENDLOGIN = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var TYPEFONTENDLOGIN;
(function (TYPEFONTENDLOGIN) {
    TYPEFONTENDLOGIN["FireBase_Facebook"] = "firebase-facebook";
    TYPEFONTENDLOGIN["FireBase_Google"] = "firebase-google";
    TYPEFONTENDLOGIN["FireBase_Whatapp"] = "firebase-whatsapp";
    TYPEFONTENDLOGIN["FireBase_Apple"] = "firebase-apple";
    TYPEFONTENDLOGIN["Client_Google"] = "client-google";
})(TYPEFONTENDLOGIN || (exports.TYPEFONTENDLOGIN = TYPEFONTENDLOGIN = {}));
class FontEndSignUpDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { token: { required: true, type: () => String }, phone: { required: true, type: () => String, pattern: "/^\\+[1-9]\\d{1,14}$/" }, nonce: { required: true, type: () => String }, type: { required: true, enum: require("./font-end-sign-up.dto").TYPEFONTENDLOGIN } };
    }
}
exports.FontEndSignUpDto = FontEndSignUpDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FontEndSignUpDto.prototype, "token", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\+[1-9]\d{1,14}$/),
    __metadata("design:type", String)
], FontEndSignUpDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FontEndSignUpDto.prototype, "nonce", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEnum)(TYPEFONTENDLOGIN),
    __metadata("design:type", String)
], FontEndSignUpDto.prototype, "type", void 0);
class FontEndSendOtpDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { phone: { required: true, type: () => String, pattern: "/^\\+[1-9]\\d{1,14}$/" }, type: { required: true, enum: require("./font-end-sign-up.dto").TYPEFONTENDLOGIN } };
    }
}
exports.FontEndSendOtpDto = FontEndSendOtpDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\+[1-9]\d{1,14}$/),
    __metadata("design:type", String)
], FontEndSendOtpDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEnum)(TYPEFONTENDLOGIN),
    __metadata("design:type", String)
], FontEndSendOtpDto.prototype, "type", void 0);
//# sourceMappingURL=font-end-sign-up.dto.js.map