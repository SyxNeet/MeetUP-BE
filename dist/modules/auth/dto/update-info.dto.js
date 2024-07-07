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
exports.UpdateInfoSettingDto = exports.UpdateInfoDto = void 0;
const openapi = require("@nestjs/swagger");
const curency_entity_1 = require("../../curency/entities/curency.entity");
const lang_entity_1 = require("../../langs/entities/lang.entity");
const class_validator_1 = require("class-validator");
class UpdateInfoDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { provider_code: { required: true, type: () => String, maxLength: 50 }, name: { required: true, type: () => String, maxLength: 50 }, email: { required: true, type: () => String }, phone: { required: true, type: () => String, pattern: "/^\\+[1-9]\\d{1,14}$/" }, lang: { required: true, type: () => require("../../langs/entities/lang.entity").Lang }, curency: { required: true, type: () => require("../../curency/entities/curency.entity").Curency }, whatsapp_contact: { required: true, type: () => String, pattern: "/^\\+[1-9]\\d{1,14}$/" }, birthday: { required: true, type: () => String, pattern: "/^[0-9]{2}\\/[0-9]{2}\\/[0-9]{4}$/" } };
    }
}
exports.UpdateInfoDto = UpdateInfoDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], UpdateInfoDto.prototype, "provider_code", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], UpdateInfoDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], UpdateInfoDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\+[1-9]\d{1,14}$/),
    __metadata("design:type", String)
], UpdateInfoDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", lang_entity_1.Lang)
], UpdateInfoDto.prototype, "lang", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", curency_entity_1.Curency)
], UpdateInfoDto.prototype, "curency", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\+[1-9]\d{1,14}$/),
    __metadata("design:type", String)
], UpdateInfoDto.prototype, "whatsapp_contact", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/),
    __metadata("design:type", String)
], UpdateInfoDto.prototype, "birthday", void 0);
class UpdateInfoSettingDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { provider_code: { required: true, type: () => String, maxLength: 50 }, phone: { required: true, type: () => String, pattern: "/^\\+[1-9]\\d{1,14}$/" }, lang: { required: true, type: () => require("../../langs/entities/lang.entity").Lang }, curency: { required: true, type: () => require("../../curency/entities/curency.entity").Curency }, whatsapp_contact: { required: true, type: () => String, pattern: "/^\\+[1-9]\\d{1,14}$/" }, notication: { required: true, type: () => Boolean }, localtion: { required: true, type: () => Boolean }, birthday: { required: true, type: () => String, pattern: "/^[0-9]{2}\\/[0-9]{2}\\/[0-9]{4}$/" } };
    }
}
exports.UpdateInfoSettingDto = UpdateInfoSettingDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], UpdateInfoSettingDto.prototype, "provider_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\+[1-9]\d{1,14}$/),
    __metadata("design:type", String)
], UpdateInfoSettingDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", lang_entity_1.Lang)
], UpdateInfoSettingDto.prototype, "lang", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", curency_entity_1.Curency)
], UpdateInfoSettingDto.prototype, "curency", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\+[1-9]\d{1,14}$/),
    __metadata("design:type", String)
], UpdateInfoSettingDto.prototype, "whatsapp_contact", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateInfoSettingDto.prototype, "notication", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateInfoSettingDto.prototype, "localtion", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/),
    __metadata("design:type", String)
], UpdateInfoSettingDto.prototype, "birthday", void 0);
//# sourceMappingURL=update-info.dto.js.map