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
exports.TravelTypeController = void 0;
const openapi = require("@nestjs/swagger");
const policies_guard_1 = require("../auth/guards/policies.guard");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const common_type_1 = require("../shared/types/common.type");
const jwt_access_token_guard_1 = require("../auth/guards/jwt-access-token.guard");
const create_travel_type_dto_1 = require("./dto/create-travel-type.dto");
const travel_type_service_1 = require("./travel-type.service");
const travel_type_entity_1 = require("./entities/travel.type.entity");
const req_fillter_dto_1 = require("./dto/req.fillter.dto");
const className = 'travel-type';
let TravelTypeController = class TravelTypeController {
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
exports.TravelTypeController = TravelTypeController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_fillter_dto_1.TravelStyleFilterDto, Object]),
    __metadata("design:returntype", Promise)
], TravelTypeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TravelTypeController.prototype, "GetById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Create, travel_type_entity_1.TravelType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: require("./entities/travel.type.entity").TravelType }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_travel_type_dto_1.CreateTravelTypeDto, Object]),
    __metadata("design:returntype", Promise)
], TravelTypeController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Update, travel_type_entity_1.TravelType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: require("./entities/travel.type.entity").TravelType }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_travel_type_dto_1.CreateTravelTypeDto, Object]),
    __metadata("design:returntype", Promise)
], TravelTypeController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Delete, travel_type_entity_1.TravelType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TravelTypeController.prototype, "delete", null);
__decorate([
    (0, common_1.Delete)('permanently/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Delete, travel_type_entity_1.TravelType)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TravelTypeController.prototype, "permanentlyDelete", null);
exports.TravelTypeController = TravelTypeController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [travel_type_service_1.TravelTypeService])
], TravelTypeController);
//# sourceMappingURL=travel-type.controller.js.map