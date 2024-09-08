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
exports.AppTourController = void 0;
const openapi = require("@nestjs/swagger");
const search_dto_1 = require("../../dto/search.dto");
const request_header_decorator_1 = require("../../../shared/decorators/request-header.decorator");
const header_curency_dto_1 = require("../../../shared/dto/header-curency.dto");
const weather_service_1 = require("../../../weathers/weather.service");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const req_autocomplate_dto_1 = require("./dto/req.autocomplate.dto");
const req_filter_dto_1 = require("./dto/req.filter.dto");
const req_tourgift_dto_1 = require("./dto/req.tourgift.dto");
const tour_service_1 = require("./tour.service");
const tripadvisor_service_1 = require("../../../tripadvisor/tripadvisor.service");
const auth_service_1 = require("../../../auth/auth.service");
const google_map_service_1 = require("../../../google-map/google-map.service");
const className = 'app';
let AppTourController = class AppTourController {
    constructor(mainService, weather_service, tripadvisor_service, google_service, authService) {
        this.mainService = mainService;
        this.weather_service = weather_service;
        this.tripadvisor_service = tripadvisor_service;
        this.google_service = google_service;
        this.authService = authService;
    }
    async getTourSettingsFillter(query) {
        return this.mainService.getTourSettingsFillter(query);
    }
    async getTourByAutocomplate(query, req, headers) {
        const user = await this.authService.getJWTIsPublic(req);
        const { curency } = headers;
        return this.mainService.getTourAutoComplate(query, {
            curency,
            user
        });
    }
    async getTourFilter(query, req, headers) {
        const user = await this.authService.getJWTIsPublic(req);
        const { curency } = headers;
        return this.mainService.getTourFilter(query, {
            curency,
            user
        });
    }
    async getTourById(id, req, headers) {
        const user = await this.authService.getJWTIsPublic(req);
        const { curency } = headers;
        return this.mainService.getTourById(id, {
            curency,
            user
        });
    }
    async getTourBySlug(slug, req, headers) {
        const user = await this.authService.getJWTIsPublic(req);
        const { curency } = headers;
        return this.mainService.getTourBySlug(slug, {
            curency,
            user
        });
    }
    async getTourReviewByIdOverview(id, query, req) {
        const { limit = '5', page = '1' } = query;
        return this.mainService.getTourReviewByIdOverview(id, { limit, skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0 });
    }
    async getTourReviewByGoogle(id, query, req) {
        return this.google_service.getReview(id);
    }
    async getTourReviewByTripadvisor(id, query, req) {
        return this.tripadvisor_service.getReview(id);
    }
    async getTourWeatherById(id, req) {
        return this.weather_service.getTourWeatherById(id);
    }
    async getTourRelatedById(id, query, headers, req) {
        const user = await this.authService.getJWTIsPublic(req);
        const { curency } = headers;
        return this.mainService.getTourRelatedById(id, query, {
            curency,
            user
        });
    }
    async getTourCalendarById(id, req) {
        return this.mainService.getTourCalendarById(id, {});
    }
    async getTourGiftById(id, query, headers, req) {
        const user = await this.authService.getJWTIsPublic(req);
        const { curency } = headers;
        return this.mainService.getTourGiftById(id, query, {
            curency,
            user
        });
    }
    async getTourByTravelType(id, query, req, headers) {
        const user = await this.authService.getJWTIsPublic(req);
        const { curency } = headers;
        return this.mainService.getTourByTravelTour(id, query, {
            curency,
            user
        });
    }
};
exports.AppTourController = AppTourController;
__decorate([
    (0, common_1.Get)('tours/tour-setting-filter'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_autocomplate_dto_1.QuerySettingFilter]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourSettingsFillter", null);
__decorate([
    (0, common_1.Get)('tours/autocomplate'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_autocomplate_dto_1.SearchAutoCompalteDto, Object, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourByAutocomplate", null);
__decorate([
    (0, common_1.Get)('tours/filter'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_filter_dto_1.SearchFilterDto, Object, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourFilter", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourById", null);
__decorate([
    (0, common_1.Get)('tours/detail/slug/:slug'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('slug')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourBySlug", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/reviews'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.ReviewOverviewDto, Object]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourReviewByIdOverview", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/reviews-google'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.ReviewOverviewDto, Object]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourReviewByGoogle", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/reviews-tripadvisor'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.ReviewOverviewDto, Object]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourReviewByTripadvisor", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/weather'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourWeatherById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/related'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(3, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.RelatedDto,
        header_curency_dto_1.CustomeHeaderDTO, Object]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourRelatedById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/calendar'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourCalendarById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/gift'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __param(3, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, req_tourgift_dto_1.GetTourGiftDto,
        header_curency_dto_1.CustomeHeaderDTO, Object]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourGiftById", null);
__decorate([
    (0, common_1.Get)('tours/:id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Request)()),
    __param(3, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.SearchDto, Object, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], AppTourController.prototype, "getTourByTravelType", null);
exports.AppTourController = AppTourController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [tour_service_1.AppTourService,
        weather_service_1.ToursWeatherService,
        tripadvisor_service_1.TripadvisorService,
        google_map_service_1.GoogleMapService,
        auth_service_1.AuthService])
], AppTourController);
//# sourceMappingURL=tour.controller.js.map