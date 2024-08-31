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
exports.ToursController = void 0;
const openapi = require("@nestjs/swagger");
const Policies_guard_1 = require("../auth/guards/Policies.guard");
const common_type_1 = require("../shared/types/common.type");
const tour_type_entity_1 = require("../tour-type/entities/tour.type.entity");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_access_token_guard_1 = require("../auth/guards/jwt-access-token.guard");
const create_tour_dto_1 = require("./dto/create-tour.dto");
const update_tour_dto_1 = require("./dto/update-tour.dto");
const tours_service_1 = require("./tours.service");
const req_tour_filter_dto_1 = require("./dto/req.tour-filter.dto");
let ToursController = class ToursController {
    constructor(mainService) {
        this.mainService = mainService;
    }
    async findAll(query, req) {
        const { page, limit } = query;
        return this.mainService.findAll(query, null, {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
        });
    }
    async GetBySlug(slug) {
        return this.mainService.findOneBySlug(slug);
    }
    async GetById(id) {
        return this.mainService.findOne(id);
    }
    async create(body, req) {
        const { user } = req;
        return this.mainService.createModify(body, user);
    }
    async update(id, body, req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
    }
    async activeTour(id, req) {
        return this.mainService.active(id, req.user);
    }
    async delete(id, req) {
        return this.mainService.delete(id, req.user);
    }
    async permanentlyDelete(id, req) {
        return this.mainService.permanentlyDelete(id, req.user);
    }
};
exports.ToursController = ToursController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_tour_filter_dto_1.ReqTourFilterDto, Object]),
    __metadata("design:returntype", Promise)
], ToursController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('slug/:slug'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ToursController.prototype, "GetBySlug", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ToursController.prototype, "GetById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: require("../shared/entities/tour.entity").Tour }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_tour_dto_1.CreateTourDto, Object]),
    __metadata("design:returntype", Promise)
], ToursController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(Policies_guard_1.PoliciesGuard),
    (0, Policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Update, tour_type_entity_1.TourType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_tour_dto_1.UpdateTourDto, Object]),
    __metadata("design:returntype", Promise)
], ToursController.prototype, "update", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(Policies_guard_1.PoliciesGuard),
    (0, Policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Update, tour_type_entity_1.TourType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: require("../shared/entities/tour.entity").Tour }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ToursController.prototype, "activeTour", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(Policies_guard_1.PoliciesGuard),
    (0, Policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Delete, tour_type_entity_1.TourType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ToursController.prototype, "delete", null);
__decorate([
    (0, common_1.Delete)('permanently/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(Policies_guard_1.PoliciesGuard),
    (0, Policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Delete, tour_type_entity_1.TourType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ToursController.prototype, "permanentlyDelete", null);
exports.ToursController = ToursController = __decorate([
    (0, swagger_1.ApiTags)('Tours'),
    (0, common_1.Controller)('tours'),
    __metadata("design:paramtypes", [tours_service_1.ToursService])
], ToursController);
//# sourceMappingURL=tours.controller.js.map