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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleMapController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const google_map_service_1 = require("./google-map.service");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const get_map_dto_1 = require("./dto/get-map.dto");
const rabbitmq_service_1 = require("../rabbitmq/rabbitmq.service");
const className = 'google-map';
let GoogleMapController = class GoogleMapController {
    constructor(config_service, mainService, httpService, rabbitMqService) {
        this.config_service = config_service;
        this.mainService = mainService;
        this.httpService = httpService;
        this.rabbitMqService = rabbitMqService;
    }
    async findAll(query, req) {
        const { queryText, type = "textquery" } = query;
        return this.mainService.placesSearchText(queryText);
    }
    async getGoogleReview(id, req) {
        return this.mainService.getReview(id);
    }
    async add(id) {
        await this.rabbitMqService.addQueueExchanges("tour", "google-map-review", id);
        return true;
    }
};
exports.GoogleMapController = GoogleMapController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_map_dto_1.GetMapPlaceDto, Object]),
    __metadata("design:returntype", Promise)
], GoogleMapController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], GoogleMapController.prototype, "getGoogleReview", null);
__decorate([
    (0, common_1.Post)(":id"),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GoogleMapController.prototype, "add", null);
exports.GoogleMapController = GoogleMapController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [config_1.ConfigService,
        google_map_service_1.GoogleMapService,
        axios_1.HttpService,
        rabbitmq_service_1.RabbitMqService])
], GoogleMapController);
//# sourceMappingURL=google-map.controller.js.map