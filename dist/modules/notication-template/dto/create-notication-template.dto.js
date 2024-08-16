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
exports.CreateNoticationTemplateDto = void 0;
const openapi = require("@nestjs/swagger");
const files_entity_1 = require("../../files/entities/files.entity");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CreateNoticationTemplateDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { images: { required: false, type: () => require("../../files/entities/files.entity").Files }, name: { required: true, type: () => String }, timeSend: { required: true, type: () => String }, description: { required: true, type: () => String }, userId: { required: false, type: () => [require("../../shared/entities/user.entity").User] }, is_full: { required: true, type: () => Boolean }, is_now: { required: true, type: () => Boolean } };
    }
}
exports.CreateNoticationTemplateDto = CreateNoticationTemplateDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", files_entity_1.Files)
], CreateNoticationTemplateDto.prototype, "images", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateNoticationTemplateDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(item => item.is_now == false, { always: true }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDate)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        return value ? new Date(value) : null;
    }),
    __metadata("design:type", String)
], CreateNoticationTemplateDto.prototype, "timeSend", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateNoticationTemplateDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateNoticationTemplateDto.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateNoticationTemplateDto.prototype, "is_full", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateNoticationTemplateDto.prototype, "is_now", void 0);
//# sourceMappingURL=create-notication-template.dto.js.map