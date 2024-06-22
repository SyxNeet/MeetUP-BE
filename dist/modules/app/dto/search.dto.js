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
exports.BookmarkPaginateDto = exports.RelatedDto = exports.ReviewOverviewDto = exports.SearchDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class SearchDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { lat: { required: true, type: () => String }, long: { required: true, type: () => String }, limit: { required: true, type: () => String }, page: { required: true, type: () => String }, type: { required: true, type: () => String }, customer_id: { required: true, type: () => String } };
    }
}
exports.SearchDto = SearchDto;
__decorate([
    (0, class_validator_1.ValidateIf)(o => o.type === 'travel-tour-location'),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchDto.prototype, "lat", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(o => o.type === 'travel-tour-location'),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchDto.prototype, "long", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SearchDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SearchDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SearchDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], SearchDto.prototype, "customer_id", void 0);
class ReviewOverviewDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { limit: { required: true, type: () => String }, page: { required: true, type: () => String } };
    }
}
exports.ReviewOverviewDto = ReviewOverviewDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ReviewOverviewDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ReviewOverviewDto.prototype, "page", void 0);
class RelatedDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { limit: { required: true, type: () => String } };
    }
}
exports.RelatedDto = RelatedDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], RelatedDto.prototype, "limit", void 0);
class BookmarkPaginateDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { limit: { required: true, type: () => String }, page: { required: true, type: () => String }, sort: { required: true, type: () => String }, sortBy: { required: true, type: () => String } };
    }
}
exports.BookmarkPaginateDto = BookmarkPaginateDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BookmarkPaginateDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], BookmarkPaginateDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BookmarkPaginateDto.prototype, "sort", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BookmarkPaginateDto.prototype, "sortBy", void 0);
//# sourceMappingURL=search.dto.js.map