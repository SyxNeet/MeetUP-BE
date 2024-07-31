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
exports.AppNoticationController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const notication_service_1 = require("./notication.service");
const jwt_access_token_guard_1 = require("../../../auth/guards/jwt-access-token.guard");
const req_notication_dto_1 = require("./dto/req.notication.dto");
const className = 'app';
let AppNoticationController = class AppNoticationController {
    constructor(mainService) {
        this.mainService = mainService;
    }
    async addTokenNotication(body, req) {
        const { user } = req;
        const { token } = body;
        return this.mainService.addTokenNotication(token, user);
    }
    async readNotication(body, req) {
        const { user } = req;
        return this.mainService.readNotication(body, user);
    }
    async getNotication(query, req) {
        const { user } = req;
        return this.mainService.getNotication(query, user);
    }
};
exports.AppNoticationController = AppNoticationController;
__decorate([
    (0, common_1.Post)('notication/add'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_notication_dto_1.AppCreateTokenNoticationDto, Object]),
    __metadata("design:returntype", Promise)
], AppNoticationController.prototype, "addTokenNotication", null);
__decorate([
    (0, common_1.Post)('notication/read'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_notication_dto_1.AppReadNoticationDto, Object]),
    __metadata("design:returntype", Promise)
], AppNoticationController.prototype, "readNotication", null);
__decorate([
    (0, common_1.Get)('notication'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_notication_dto_1.AppGetNoticationDto, Object]),
    __metadata("design:returntype", Promise)
], AppNoticationController.prototype, "getNotication", null);
exports.AppNoticationController = AppNoticationController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [notication_service_1.AppNoticationService])
], AppNoticationController);
//# sourceMappingURL=notication.controller.js.map