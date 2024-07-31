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
exports.WebTourController = void 0;
const openapi = require("@nestjs/swagger");
const search_dto_1 = require("../../../app/dto/search.dto");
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
const className = 'web';
let WebTourController = class WebTourController {
    constructor(mainService, weather_service, tripadvisor_service) {
        this.mainService = mainService;
        this.weather_service = weather_service;
        this.tripadvisor_service = tripadvisor_service;
    }
    async getTourSettingsFillter(req) {
        return this.mainService.getTourSettingsFillter();
    }
    async getTourByAutocomplate(query, headers) {
        const { curency } = headers;
        return this.mainService.getTourAutoComplate(query, {
            curency
        });
    }
    async getTourFilter(query, headers) {
        const { curency } = headers;
        return this.mainService.getTourFilter(query, {
            curency
        });
    }
    async getTourById(id, headers) {
        const { curency } = headers;
        return this.mainService.getTourById(id, {
            curency,
        });
    }
    async getTourReviewByIdOverview(id, query) {
        const { limit = '5', page = '1' } = query;
        return this.mainService.getTourReviewByIdOverview(id, { limit, skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0 });
    }
    async getTourReviewByGoogle(id, query) {
        return this.mainService.getTourReviewByGoogle(id);
    }
    async getTourReviewByTripadvisor(id, query) {
        return this.tripadvisor_service.getReview(id);
    }
    async getTourWeatherById(id) {
        return this.weather_service.getTourWeatherById(id);
    }
    async getTourRelatedById(id, query, headers) {
        const { curency } = headers;
        return this.mainService.getTourRelatedById(id, query, {
            curency,
        });
    }
    async getTourCalendarById(id) {
        return this.mainService.getTourCalendarById(id, {});
    }
    async getTourGiftById(id, query, headers) {
        const { curency } = headers;
        return this.mainService.getTourGiftById(id, query, {
            curency,
        });
    }
    async getTourByTravelType(id, query, headers) {
        const { curency } = headers;
        return this.mainService.getTourByTravelTour(id, query, {
            curency
        });
    }
};
exports.WebTourController = WebTourController;
__decorate([
    (0, common_1.Get)('tours/tour-setting-filter'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourSettingsFillter", null);
__decorate([
    (0, common_1.Get)('tours/autocomplate'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_autocomplate_dto_1.SearchAutoCompalteDto,
        header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourByAutocomplate", null);
__decorate([
    (0, common_1.Get)('tours/filter'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_filter_dto_1.SearchFilterDto,
        header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourFilter", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/reviews'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.ReviewOverviewDto]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourReviewByIdOverview", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/reviews-google'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.ReviewOverviewDto]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourReviewByGoogle", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/reviews-tripadvisor'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.ReviewOverviewDto]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourReviewByTripadvisor", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/weather'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourWeatherById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/related'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.RelatedDto,
        header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourRelatedById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/calendar'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourCalendarById", null);
__decorate([
    (0, common_1.Get)('tours/detail/:id/gift'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, req_tourgift_dto_1.GetTourGiftDto,
        header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourGiftById", null);
__decorate([
    (0, common_1.Get)('tours/:id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_header_decorator_1.RequestHeader)(header_curency_dto_1.CustomeHeaderDTO)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, search_dto_1.SearchDto,
        header_curency_dto_1.CustomeHeaderDTO]),
    __metadata("design:returntype", Promise)
], WebTourController.prototype, "getTourByTravelType", null);
exports.WebTourController = WebTourController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [tour_service_1.WebTourService,
        weather_service_1.ToursWeatherService,
        tripadvisor_service_1.TripadvisorService])
], WebTourController);
//# sourceMappingURL=tour.controller.js.map