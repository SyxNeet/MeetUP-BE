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
exports.QuerySettingFilter = exports.SearchAutoCompalteDto = exports.APP_TOUR_FILTER_SETTING = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var APP_TOUR_FILTER_SETTING;
(function (APP_TOUR_FILTER_SETTING) {
    APP_TOUR_FILTER_SETTING["MAINTENANCE_MODE"] = "default";
    APP_TOUR_FILTER_SETTING["AUTOCOMPLATE_MODE"] = "search";
})(APP_TOUR_FILTER_SETTING || (exports.APP_TOUR_FILTER_SETTING = APP_TOUR_FILTER_SETTING = {}));
class SearchAutoCompalteDto {
    constructor() {
        this.generateGroups = () => {
            const groups = [];
            if (Object.values(APP_TOUR_FILTER_SETTING).includes(this.type)) {
                groups.push(this.type);
            }
            return groups;
        };
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { generateGroups: { required: false, type: () => Object, default: () => {
                    const groups = [];
                    if (Object.values(APP_TOUR_FILTER_SETTING).includes(this.type)) {
                        groups.push(this.type);
                    }
                    return groups;
                } }, type: { required: true, enum: require("./req.autocomplate.dto").APP_TOUR_FILTER_SETTING }, keyword: { required: true, type: () => String } };
    }
}
exports.SearchAutoCompalteDto = SearchAutoCompalteDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEnum)(APP_TOUR_FILTER_SETTING, { always: true }),
    __metadata("design:type", String)
], SearchAutoCompalteDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(o => o.type === APP_TOUR_FILTER_SETTING.AUTOCOMPLATE_MODE),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchAutoCompalteDto.prototype, "keyword", void 0);
class QuerySettingFilter {
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: true, type: () => String } };
    }
}
exports.QuerySettingFilter = QuerySettingFilter;
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySettingFilter.prototype, "type", void 0);
//# sourceMappingURL=req.autocomplate.dto.js.map