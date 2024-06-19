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
exports.AppController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_service_1 = require("./app.service");
const search_dto_1 = require("./dto/search.dto");
const jwt_access_token_guard_1 = require("../auth/guards/jwt-access-token.guard");
const app_create_order_dto_1 = require("./dto/app-create-order.dto");
const header_curency_dto_1 = require("../shared/dto/header-curency.dto");
const request_header_decorator_1 = require("../shared/decorators/request-header.decorator");
const order_service_1 = require("../orders/order.service");
const bookmark_service_1 = require("../bookmark/bookmark.service");
const weather_service_1 = require("../weathers/weather.service");
const className = 'app';
let AppController = class AppController {
    constructor(mainService, order_service, bookmark_service, weather_service) {
        this.mainService = mainService;
        this.order_service = order_service;
        this.bookmark_service = bookmark_service;
        this.weather_service = weather_service;
    }
    async home() {
        return this.mainService.getHome();
    }
    async homeTour() {
        return this.mainService.getHomeTour();
    }
    async getTourById(id, req, headers) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.getTourById(id, {
            curency,
            user
        });
    }
    async getTourReviewByIdOverview(id, query, req) {
        const { limit = '5', page = '1' } = query;
        return this.mainService.getTourReviewByIdOverview(id, { limit, skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0 });
    }
    async getTourWeatherById(id, req) {
        return this.weather_service.getTourWeatherById(id);
    }
    async getTourRelatedById(id, query, headers, req) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.getTourRelatedById(id, query, {
            curency,
            user
        });
    }
    async getTourCalendarById(id, req) {
        return this.mainService.getTourCalendarById(id, {});
    }
    async getTourByTravelType(id, query, req, headers) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.getTourByTravelTour(id, query, {
            curency,
            user
        });
    }
    async getAppConfig() {
        return this.mainService.getAppConfig();
    }
    async createOrder(body, headers, req) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.createOrder(body, user, {
            curency
        });
    }
    async getOrderIPN(update) {
        console.log('ipn', update);
        return this.order_service.updateIPNOrder(update);
    }
    async getOrder(id, headers, req) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.getOrder(id, user, {
            curency: curency
        });
    }
    async getOrderThanks(code, req, update) {
        const { user } = req;
        console.log('update', update);
        return this.order_service.updateThankOrder(code, update, user, {});
    }
    async getAllOrder(id, headers, req) {
        const { user } = req;
        const { curency } = headers;
        return this.mainService.getAllOrder(user, {
            curency: curency
        });
    }
    async getBookmark(query, req, headers) {
        const { user } = req;
        const { curency } = headers;
        return this.bookmark_service.serviceGetBookmark(query, user, {
            curency
        });
    }
    async deleteBookmark(id, req) {
        const { user } = req;
        return this.bookmark_service.serviceDelteBookmark(id, user);
    }
    async postBookmark(id, req) {
        const { user } = req;
        return this.bookmark_service.serviceAddBookmark(id, user);
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)('home'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "home", null);
__decorate([
    (0, common_1.Get)('home-tour'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "homeTour", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getTourById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/reviews'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.ReviewOverviewDto, Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getTourReviewByIdOverview", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/weather'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getTourWeatherById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/related'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(3, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.RelatedDto,
        header_curency_dto_1.CustomeHeaderDTO, Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getTourRelatedById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/calendar'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getTourCalendarById", null);
__decorate([
    (0, common_1.Get)('tours/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Request)()),
    __param(3, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.SearchDto, Object, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getTourByTravelType", null);
__decorate([
    (0, common_1.Get)('app-config'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getAppConfig", null);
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
], AppController.prototype, "createOrder", null);
__decorate([
    (0, common_1.Get)('order/ipn'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getOrderIPN", null);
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
], AppController.prototype, "getOrder", null);
__decorate([
    (0, common_1.Get)('order/:code/thank'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('code')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getOrderThanks", null);
__decorate([
    (0, common_1.Get)('order'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, header_curency_dto_1.CustomeHeaderDTO, Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getAllOrder", null);
__decorate([
    (0, common_1.Get)('bookmark'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [search_dto_1.BookmarkPaginateDto, Object, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getBookmark", null);
__decorate([
    (0, common_1.Delete)('bookmark/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "deleteBookmark", null);
__decorate([
    (0, common_1.Post)('bookmark/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "postBookmark", null);
exports.AppController = AppController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [app_service_1.AppService,
        order_service_1.OrderService,
        bookmark_service_1.BookmarkService,
        weather_service_1.ToursWeatherService])
], AppController);
//# sourceMappingURL=app.controller.js.map