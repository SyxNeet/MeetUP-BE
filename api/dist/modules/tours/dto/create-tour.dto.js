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
const class_validator_1 = require("class-validator");
const tour_type_entity_1 = require("../../tour-type/entities/tour.type.entity");
const user_entity_1 = require("../../users/entities/user.entity");
const travel_type_schema_1 = require("../../../schemas/travel.type.schema");
class CreateTourDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { location_go: { required: true, type: () => String, maxLength: 50 }, destination: { required: true, type: () => String, maxLength: 50 }, max_client: { required: true, type: () => String }, min_client: { required: true, type: () => String }, lang: { required: true, type: () => [require("../../../schemas/lang.schame").Lang] }, accept_cancel: { required: true, type: () => Object }, cancel_before_day: { required: false, type: () => Object }, video: { required: false, type: () => Object }, images: { required: false, type: () => [require("../../../schemas/images.schema").Image] }, type: { required: true, type: () => require("../../tour-type/entities/tour.type.entity").TourType }, travel_type: { required: true, type: () => require("../../../schemas/travel.type.schema").TravelType }, utilitiesIncluded: { required: false, type: () => [Object] }, exclusionUtility: { required: false, type: () => [Object] }, price: { required: false, type: () => [require("../entities/tour.price.schema").TourPrice] }, schedule: { required: false, type: () => [require("../entities/tour.schedule.schema").TourSchedule] }, highlight: { required: false, type: () => [require("../entities/tour.highlight.schema").TourHighlight] }, author: { required: false, type: () => require("../../users/entities/user.entity").User } };
    }
}
exports.CreateTourDto = CreateTourDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], CreateTourDto.prototype, "location_go", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], CreateTourDto.prototype, "destination", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", String)
], CreateTourDto.prototype, "max_client", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", String)
], CreateTourDto.prototype, "min_client", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "lang", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTourDto.prototype, "accept_cancel", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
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
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", tour_type_entity_1.TourType)
], CreateTourDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", travel_type_schema_1.TravelType)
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
], CreateTourDto.prototype, "price", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "schedule", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateTourDto.prototype, "highlight", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", user_entity_1.User)
], CreateTourDto.prototype, "author", void 0);
//# sourceMappingURL=create-tour.dto.js.map