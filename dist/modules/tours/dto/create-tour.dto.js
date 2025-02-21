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
exports.CreateTourDto = void 0;
const openapi = require("@nestjs/swagger");
const vendor_entity_1 = require("../../vendor/entities/vendor.entity");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const tour_type_entity_1 = require("../../tour-type/entities/tour.type.entity");
const create_tour_price_dto_1 = require("./create-tour-price.dto");
const create_tour_schedule_dto_1 = require("./create-tour-schedule.dto");
const create_tour_service_dto_1 = require("./create-tour-service.dto");
class CreateTourDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { location_go: { required: true, type: () => [String] }, destination: { required: true, type: () => Object }, numberOfDays: { required: true, type: () => Number, minimum: 0 }, numberOfNights: { required: true, type: () => Number, minimum: 0 }, max_client: { required: true, type: () => Number }, min_client: { required: true, type: () => Number }, langs: { required: true, type: () => [require("../../langs/entities/lang.entity").Lang] }, accept_cancel: { required: true, type: () => Object }, cancel_before_day: { required: false, type: () => Object, minimum: 0 }, video: { required: false, type: () => Object }, images: { required: false, type: () => [require("../../files/entities/files.entity").Files] }, shortVideo: { required: false, type: () => [require("../../files/entities/files.entity").Files] }, type: { required: true, type: () => require("../../tour-type/entities/tour.type.entity").TourType }, travel_type: { required: true, type: () => [require("../../travel-type/entities/travel.type.entity").TravelType] }, utilitiesIncluded: { required: false, type: () => [Object] }, exclusionUtility: { required: true, type: () => [Object] }, utilitiesIncluded_input: { required: true, type: () => [Object] }, exclusionUtility_input: { required: true, type: () => [Object] }, prices: { required: false, type: () => [require("./create-tour-price.dto").CreateTourPriceDto] }, schedules: { required: false, type: () => [require("./create-tour-schedule.dto").CreateTourScheduleDto] }, author: { required: false, type: () => Object }, name: { required: true, type: () => String }, description: { required: true, type: () => String }, content: { required: true, type: () => String }, highlight: { required: true, type: () => [String] }, QandA: { required: true, type: () => [Object] }, infoOther: { required: true, type: () => Object }, extra_service: { required: false, type: () => [require("./create-tour-service.dto").CreateTourServiceDto] }, startDayRelay: { required: true, type: () => [String] }, video_url: { required: true, type: () => String }, google_map_url: { required: true, type: () => Object }, trip_advisor_url: { required: true, type: () => String }, update_trip_advisor_url: { required: true, type: () => Boolean }, update_google_map_url: { required: true, type: () => Boolean }, widget_url: { required: true, type: () => String }, vendorId: { required: true, type: () => require("../../vendor/entities/vendor.entity").Vendor }, commission_firstdeal: { required: true, type: () => Number }, commission: { required: true, type: () => Number }, rate: { required: true, type: () => Number }, countReview: { required: true, type: () => Number }, is_hot: { required: true, type: () => Boolean }, is_active: { required: true, type: () => Boolean } };
    }
}
exports.CreateTourDto = CreateTourDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "location_go", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateTourDto.prototype, "destination", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateTourDto.prototype, "numberOfDays", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateTourDto.prototype, "numberOfNights", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateTourDto.prototype, "max_client", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateTourDto.prototype, "min_client", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "langs", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTourDto.prototype, "accept_cancel", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateTourDto.prototype, "cancel_before_day", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTourDto.prototype, "video", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "images", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "shortVideo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", tour_type_entity_1.TourType)
], CreateTourDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "travel_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "utilitiesIncluded", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "exclusionUtility", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "utilitiesIncluded_input", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "exclusionUtility_input", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_tour_price_dto_1.CreateTourPriceDto),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "prices", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_tour_schedule_dto_1.CreateTourScheduleDto),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "schedules", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateTourDto.prototype, "author", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTourDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTourDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTourDto.prototype, "content", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "highlight", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "QandA", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateTourDto.prototype, "infoOther", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_tour_service_dto_1.CreateTourServiceDto),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "extra_service", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "startDayRelay", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTourDto.prototype, "video_url", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateTourDto.prototype, "google_map_url", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTourDto.prototype, "trip_advisor_url", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTourDto.prototype, "update_trip_advisor_url", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTourDto.prototype, "update_google_map_url", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTourDto.prototype, "widget_url", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", vendor_entity_1.Vendor)
], CreateTourDto.prototype, "vendorId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateTourDto.prototype, "commission_firstdeal", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateTourDto.prototype, "commission", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateTourDto.prototype, "rate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateTourDto.prototype, "countReview", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTourDto.prototype, "is_hot", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTourDto.prototype, "is_active", void 0);
//# sourceMappingURL=create-tour.dto.js.map