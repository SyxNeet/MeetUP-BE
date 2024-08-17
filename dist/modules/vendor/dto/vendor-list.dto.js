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
exports.VendorListDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class VendorListDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { limit: { required: true, type: () => Number }, page: { required: true, type: () => Number }, search: { required: true, type: () => String }, startDate: { required: false, type: () => Date }, endDate: { required: false, type: () => Date } };
    }
}
exports.VendorListDto = VendorListDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        return Number(value);
    }),
    (0, swagger_1.ApiProperty)({ name: 'limit', required: true, type: Number, example: 10 }),
    __metadata("design:type", Number)
], VendorListDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        return Number(value);
    }),
    (0, swagger_1.ApiProperty)({ name: 'page', required: true, type: Number, example: 10 }),
    __metadata("design:type", Number)
], VendorListDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ name: 'search', required: false, type: String }),
    __metadata("design:type", String)
], VendorListDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    (0, swagger_1.ApiProperty)({ name: 'startDate', required: false, type: String }),
    __metadata("design:type", Date)
], VendorListDto.prototype, "startDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    (0, swagger_1.ApiProperty)({ name: 'endDate', required: false, type: String }),
    __metadata("design:type", Date)
], VendorListDto.prototype, "endDate", void 0);
//# sourceMappingURL=vendor-list.dto.js.map