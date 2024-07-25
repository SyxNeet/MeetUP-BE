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
exports.CreateNewDto = void 0;
const openapi = require("@nestjs/swagger");
const files_entity_1 = require("../../files/entities/files.entity");
const categories_entity_1 = require("../../shared/entities/categories.entity");
const class_validator_1 = require("class-validator");
class CreateNewDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { images: { required: true, type: () => require("../../files/entities/files.entity").Files }, name: { required: true, type: () => String }, description: { required: true, type: () => String }, isFullDay: { required: true, type: () => Boolean }, timeStart: { required: true, type: () => String }, timeEnd: { required: true, type: () => String }, locationId: { required: true, type: () => [Object] }, categoryId: { required: true, type: () => require("../../shared/entities/categories.entity").Category }, is_active: { required: true, type: () => Boolean } };
    }
}
exports.CreateNewDto = CreateNewDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", files_entity_1.Files)
], CreateNewDto.prototype, "images", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateNewDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateNewDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateNewDto.prototype, "isFullDay", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateNewDto.prototype, "timeStart", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateNewDto.prototype, "timeEnd", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateNewDto.prototype, "locationId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", categories_entity_1.Category)
], CreateNewDto.prototype, "categoryId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateNewDto.prototype, "is_active", void 0);
//# sourceMappingURL=create-new.dto.js.map