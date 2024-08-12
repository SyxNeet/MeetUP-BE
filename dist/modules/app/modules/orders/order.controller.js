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
exports.AppOrderController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const order_service_1 = require("./order.service");
const jwt_access_token_guard_1 = require("../../../auth/guards/jwt-access-token.guard");
const req_order_dto_1 = require("./dto/req.order.dto");
const header_curency_dto_1 = require("../../../shared/dto/header-curency.dto");
const request_header_decorator_1 = require("../../../shared/decorators/request-header.decorator");
const order_service_2 = require("../../../orders/order.service");
const app_create_order_dto_1 = require("./dto/app-create-order.dto");
const className = 'app';
let AppOrderController = class AppOrderController {
    constructor(mainService, order_service) {
        this.mainService = mainService;
        this.order_service = order_service;
    }
    async createOrder(body, headers, req) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.createOrder(body, user, {
            curency
        });
    }
    async createOrderWeb(body, headers, req) {
        const { curency } = headers;
        return this.mainService.createOrderWeb(body, {
            curency
        });
    }
    async getOrderWeb(code, headers) {
        const { curency } = headers;
        return this.mainService.getOrderWeb(code, {
            curency: curency
        });
    }
    async updateOrder(id, body, headers, req) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.updateOrder(id, body, {
            curency: curency,
            user
        });
    }
    async getOrderIPN(update) {
        console.log('ipn', update);
        return this.mainService.updateIPNOrder(update);
    }
    async getOrder(id, headers, req) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.getOrder(id, user, {
            curency: curency
        });
    }
    async getOrderThanks(code, req, update, res) {
        const { user } = req;
        return this.mainService.updateThankOrder(code, update, user, {
            res
        });
    }
    async getAllOrder(id, query, headers, req) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.getAllOrder(query, user, {
            curency: curency
        });
    }
};
exports.AppOrderController = AppOrderController;
__decorate([
    (0, common_1.Post)('order'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [app_create_order_dto_1.AppCreateOrderDto,
        header_curency_dto_1.CustomeHeaderDTO, Object]),
    __metadata("design:returntype", Promise)
], AppOrderController.prototype, "createOrder", null);
__decorate([
    (0, common_1.Post)('order/web'),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [app_create_order_dto_1.AppCreateOrderWebDto,
        header_curency_dto_1.CustomeHeaderDTO, Object]),
    __metadata("design:returntype", Promise)
], AppOrderController.prototype, "createOrderWeb", null);
__decorate([
    (0, common_1.Get)('order/web/:code'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('code')),
    __param(1, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppOrderController.prototype, "getOrderWeb", null);
__decorate([
    (0, common_1.Patch)('order/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(3, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, req_order_dto_1.ReqUpdateOrderDto,
        header_curency_dto_1.CustomeHeaderDTO, Object]),
    __metadata("design:returntype", Promise)
], AppOrderController.prototype, "updateOrder", null);
__decorate([
    (0, common_1.Get)('order/ipn'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppOrderController.prototype, "getOrderIPN", null);
__decorate([
    (0, common_1.Get)('order/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, header_curency_dto_1.CustomeHeaderDTO, Object]),
    __metadata("design:returntype", Promise)
], AppOrderController.prototype, "getOrder", null);
__decorate([
    (0, common_1.Get)('order/:code/thank'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('code')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Query)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object, Object]),
    __metadata("design:returntype", Promise)
], AppOrderController.prototype, "getOrderThanks", null);
__decorate([
    (0, common_1.Get)('order'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(3, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, req_order_dto_1.ReqOrderDto,
        header_curency_dto_1.CustomeHeaderDTO, Object]),
    __metadata("design:returntype", Promise)
], AppOrderController.prototype, "getAllOrder", null);
exports.AppOrderController = AppOrderController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [order_service_1.AppOrderService,
        order_service_2.OrderService])
], AppOrderController);
//# sourceMappingURL=order.controller.js.map