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
exports.AppGiftController = void 0;
const openapi = require("@nestjs/swagger");
const jwt_access_token_guard_1 = require("../../../auth/guards/jwt-access-token.guard");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const request_header_decorator_1 = require("../../../shared/decorators/request-header.decorator");
const header_curency_dto_1 = require("../../../shared/dto/header-curency.dto");
const req_filter_1 = require("./dto/req.filter");
const gift_service_1 = require("./gift.service");
const search_dto_1 = require("../../../app/dto/search.dto");
const className = 'app';
let AppGiftController = class AppGiftController {
    constructor(mainService) {
        this.mainService = mainService;
    }
    async getGiftDetail(req, query, headers) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.getGiftFilter(query, {
            user,
            curency
        });
    }
    async getTourByGift(id, req, headers, query) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.serviceGetTourByGift(id, query, {
            curency,
            user
        });
    }
};
exports.AppGiftController = AppGiftController;
__decorate([
    (0, common_1.Get)('gift'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, req_filter_1.SearchGiftFilterDto,
        header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppGiftController.prototype, "getGiftDetail", null);
__decorate([
    (0, common_1.Get)('gift/:id/tour'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(3, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, header_curency_dto_1.CustomeHeaderDTO,
        search_dto_1.RelatedDto]),
    __metadata("design:returntype", Promise)
], AppGiftController.prototype, "getTourByGift", null);
exports.AppGiftController = AppGiftController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [gift_service_1.AppGiftService])
], AppGiftController);
//# sourceMappingURL=gift.controller.js.map