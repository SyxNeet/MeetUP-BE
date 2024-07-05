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
exports.ToursTypeController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const tours_type_service_1 = require("./tours-type.service");
const create_tour_type_dto_1 = require("./dto/create-tour-type.dto");
const tour_type_entity_1 = require("./entities/tour.type.entity");
const jwt_access_token_guard_1 = require("../auth/guards/jwt-access-token.guard");
const Policies_guard_1 = require("../auth/guards/Policies.guard");
const common_type_1 = require("../shared/types/common.type");
const req_fillter_dto_1 = require("./dto/req.fillter.dto");
const className = 'tour-type';
let ToursTypeController = class ToursTypeController {
    constructor(mainService) {
        this.mainService = mainService;
    }
    async findAll(query, req) {
        const { page, limit, ...filter } = query;
        let options = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
        };
        return this.mainService.findAll(filter, null, options);
    }
    async GetById(id) {
        return this.mainService.findOne(id);
    }
    async create(body, req) {
        return this.mainService.create({
            ...body, ...{
                author: req.user.id
            }
        });
    }
    async update(id, body, req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
    }
    async delete(id, req) {
        return this.mainService.delete(id, req.user);
    }
    async permanentlyDelete(id, req) {
        return this.mainService.permanentlyDelete(id, req.user);
    }
};
exports.ToursTypeController = ToursTypeController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_fillter_dto_1.TourStyleFilterDto, Object]),
    __metadata("design:returntype", Promise)
], ToursTypeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ToursTypeController.prototype, "GetById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(Policies_guard_1.PoliciesGuard),
    (0, Policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Create, tour_type_entity_1.TourType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: require("./entities/tour.type.entity").TourType }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_tour_type_dto_1.CreateTourTypeDto, Object]),
    __metadata("design:returntype", Promise)
], ToursTypeController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(Policies_guard_1.PoliciesGuard),
    (0, Policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Update, tour_type_entity_1.TourType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: require("./entities/tour.type.entity").TourType }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_tour_type_dto_1.CreateTourTypeDto, Object]),
    __metadata("design:returntype", Promise)
], ToursTypeController.prototype, "update", null);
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
], ToursTypeController.prototype, "delete", null);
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
], ToursTypeController.prototype, "permanentlyDelete", null);
exports.ToursTypeController = ToursTypeController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [tours_type_service_1.ToursTypeService])
], ToursTypeController);
//# sourceMappingURL=tours-type.controller.js.map