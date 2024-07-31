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
exports.AppLocationController = void 0;
const openapi = require("@nestjs/swagger");
const jwt_access_token_guard_1 = require("../../../auth/guards/jwt-access-token.guard");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const location_service_1 = require("./location.service");
const search_dto_1 = require("../../../app/dto/search.dto");
const header_curency_dto_1 = require("../../../shared/dto/header-curency.dto");
const request_header_decorator_1 = require("../../../shared/decorators/request-header.decorator");
const req_tourgift_dto_1 = require("../tours/dto/req.tourgift.dto");
const className = 'app';
let AppLocationController = class AppLocationController {
    constructor(mainService) {
        this.mainService = mainService;
    }
    async getLocation(req, query) {
        const { user } = req;
        return this.mainService.serviceGetLocation(query, user);
    }
    async getLocationWeather(id, req) {
        const { user } = req;
        return this.mainService.getLocationWeatherById(id);
    }
    async getLocationEelated(id, req, query) {
        const { user } = req;
        return this.mainService.serviceGetLocation(query, user, {
            block: id
        });
    }
    async getLocationGiftById(id, req, query, headers) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.getLocationGiftById(id, query, {
            curency,
            user
        });
    }
    async getLocationById(id, req) {
        const { user } = req;
        return this.mainService.getLocationById(id, user);
    }
};
exports.AppLocationController = AppLocationController;
__decorate([
    (0, common_1.Get)('location'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.RelatedDto]),
    __metadata("design:returntype", Promise)
], AppLocationController.prototype, "getLocation", null);
__decorate([
    (0, common_1.Get)('location/:id/weather'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AppLocationController.prototype, "getLocationWeather", null);
__decorate([
    (0, common_1.Get)('location/:id/another'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, search_dto_1.RelatedDto]),
    __metadata("design:returntype", Promise)
], AppLocationController.prototype, "getLocationEelated", null);
__decorate([
    (0, common_1.Get)('location/:id/gift'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Query)()),
    __param(3, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, req_tourgift_dto_1.GetTourGiftDto,
        header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppLocationController.prototype, "getLocationGiftById", null);
__decorate([
    (0, common_1.Get)('location/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AppLocationController.prototype, "getLocationById", null);
exports.AppLocationController = AppLocationController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [location_service_1.AppLocationService])
], AppLocationController);
//# sourceMappingURL=location.controller.js.map