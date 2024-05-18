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
const rxjs_1 = require("rxjs");
const className = 'google-map';
let GoogleMapController = class GoogleMapController {
    constructor(config_service, mainService, httpService) {
        this.config_service = config_service;
        this.mainService = mainService;
        this.httpService = httpService;
    }
    async findAll(query, req) {
        const { queryText, type = "textquery" } = query;
        const GOOGLE_MAP_API_KEY = this.config_service.get("GOOGLE_MAP_API_KEY");
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`https://maps.googleapis.com/maps/api/place/textsearch/json?query=${queryText}&inputtype=${type}&key=${GOOGLE_MAP_API_KEY}`).pipe((0, rxjs_1.catchError)((error) => {
            throw 'An error happened!';
        })));
        return data;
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
exports.GoogleMapController = GoogleMapController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [config_1.ConfigService,
        google_map_service_1.GoogleMapService,
        axios_1.HttpService])
], GoogleMapController);
//# sourceMappingURL=google-map.controller.js.map