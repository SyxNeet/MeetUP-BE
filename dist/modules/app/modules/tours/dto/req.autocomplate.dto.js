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
exports.SearchAutoCompalteDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class SearchAutoCompalteDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { lat: { required: true, type: () => String }, long: { required: true, type: () => String }, limit: { required: true, type: () => String }, page: { required: true, type: () => String }, type: { required: true, type: () => String }, customer_id: { required: true, type: () => String } };
    }
}
exports.SearchAutoCompalteDto = SearchAutoCompalteDto;
__decorate([
    (0, class_validator_1.ValidateIf)(o => o.type === 'travel-tour-location'),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchAutoCompalteDto.prototype, "lat", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(o => o.type === 'travel-tour-location'),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchAutoCompalteDto.prototype, "long", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SearchAutoCompalteDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SearchAutoCompalteDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SearchAutoCompalteDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], SearchAutoCompalteDto.prototype, "customer_id", void 0);
//# sourceMappingURL=req.autocomplate.dto.js.map