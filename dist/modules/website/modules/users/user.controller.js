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
exports.AppUserController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const user_service_1 = require("./user.service");
const jwt_access_token_guard_1 = require("../../../auth/guards/jwt-access-token.guard");
const className = 'app';
let AppUserController = class AppUserController {
    constructor(mainService) {
        this.mainService = mainService;
    }
    async getTourReviewByIdOverview(req) {
        const { user } = req;
        return this.mainService.deleteAccount(user);
    }
    async getOrderPay(req) {
        const { user } = req;
        return this.mainService.getPay(user);
    }
};
exports.AppUserController = AppUserController;
__decorate([
    (0, common_1.Delete)('user/delete'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppUserController.prototype, "getTourReviewByIdOverview", null);
__decorate([
    (0, common_1.Get)('user/pay'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppUserController.prototype, "getOrderPay", null);
exports.AppUserController = AppUserController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [user_service_1.AppUserService])
], AppUserController);
//# sourceMappingURL=user.controller.js.map