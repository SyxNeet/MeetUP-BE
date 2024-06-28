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
exports.SearchFilterDto = exports.ESort = exports.ESumbol = exports.APP_TOUR_FILTER_SETTING = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
var APP_TOUR_FILTER_SETTING;
(function (APP_TOUR_FILTER_SETTING) {
    APP_TOUR_FILTER_SETTING["TRAVEL_MODE"] = "travel_type";
    APP_TOUR_FILTER_SETTING["KEY_MODE"] = "search";
})(APP_TOUR_FILTER_SETTING || (exports.APP_TOUR_FILTER_SETTING = APP_TOUR_FILTER_SETTING = {}));
var ESumbol;
(function (ESumbol) {
    ESumbol["All"] = "all";
    ESumbol["Equal"] = "=";
    ESumbol["Low"] = "<";
    ESumbol["High"] = ">";
})(ESumbol || (exports.ESumbol = ESumbol = {}));
var ESort;
(function (ESort) {
    ESort["All"] = "all";
    ESort["Price_ASC"] = "price_asc";
    ESort["Price_DESC"] = "price_desc";
    ESort["Rate_ASC"] = "rate_asc";
    ESort["Rate_DESC"] = "rate_desc";
})(ESort || (exports.ESort = ESort = {}));
class SearchFilterDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { keyword: { required: true, type: () => String }, travel_type: { required: true, type: () => String }, duration: { required: true, type: () => Number }, duration_symbol: { required: true, enum: require("./req.filter.dto").ESumbol }, sort: { required: true, enum: require("./req.filter.dto").ESort }, limit: { required: true, type: () => Number }, page: { required: true, type: () => Number } };
    }
}
exports.SearchFilterDto = SearchFilterDto;
__decorate([
    (0, class_validator_1.ValidateIf)(o => !o?.travel_type),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchFilterDto.prototype, "keyword", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(o => !o?.keyword),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchFilterDto.prototype, "travel_type", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(o => o?.duration_symbol != ESumbol.All),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        return Number(value);
    }),
    __metadata("design:type", Number)
], SearchFilterDto.prototype, "duration", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEnum)(ESumbol),
    __metadata("design:type", String)
], SearchFilterDto.prototype, "duration_symbol", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEnum)(ESort),
    __metadata("design:type", String)
], SearchFilterDto.prototype, "sort", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        return Number(value);
    }),
    __metadata("design:type", Number)
], SearchFilterDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        return Number(value);
    }),
    __metadata("design:type", Number)
], SearchFilterDto.prototype, "page", void 0);
//# sourceMappingURL=req.filter.dto.js.map