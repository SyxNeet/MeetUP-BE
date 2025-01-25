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
exports.VendorController = void 0;
const openapi = require("@nestjs/swagger");
const policies_guard_1 = require("../auth/guards/policies.guard");
const common_type_1 = require("../shared/types/common.type");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_access_token_guard_1 = require("../auth/guards/jwt-access-token.guard");
const create_tour_type_dto_1 = require("./dto/create-tour-type.dto");
const vendor_entity_1 = require("./entities/vendor.entity");
const vendor_service_1 = require("./vendor.service");
const vendor_list_dto_1 = require("./dto/vendor-list.dto");
const className = 'vendor';
let VendorController = class VendorController {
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
    async GetById(id) {
        return this.mainService.findOneById(id);
    }
    async create(body, req) {
        const { password, ...dataCreateBody } = body;
        let dataCreate = {
            ...dataCreateBody,
            author: req.user.id,
        };
        if (body?.password && body?.password != "") {
            dataCreate.password = password;
        }
        return this.mainService.create(dataCreate);
    }
    async update(id, body, req) {
        const { password, ...dataUpdateBody } = body;
        let dataUpdate = {
            ...dataUpdateBody,
        };
        if (body?.password && body?.password != "") {
            dataUpdate.password = password;
        }
        return this.mainService.update_by(id, dataUpdate, req.user);
    }
    async delete(id, req) {
        return this.mainService.delete(id, req.user);
    }
    async permanentlyDelete(id, req) {
        return this.mainService.permanentlyDelete(id, req.user);
    }
};
exports.VendorController = VendorController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [vendor_list_dto_1.VendorListDto, Object]),
    __metadata("design:returntype", Promise)
], VendorController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VendorController.prototype, "GetById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Create, vendor_entity_1.Vendor)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: require("./entities/vendor.entity").Vendor }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_tour_type_dto_1.CreateVendorDto, Object]),
    __metadata("design:returntype", Promise)
], VendorController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Update, vendor_entity_1.Vendor)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: require("./entities/vendor.entity").Vendor }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_tour_type_dto_1.CreateVendorDto, Object]),
    __metadata("design:returntype", Promise)
], VendorController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Delete, vendor_entity_1.Vendor)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VendorController.prototype, "delete", null);
__decorate([
    (0, common_1.Delete)('permanently/:id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(policies_guard_1.PoliciesGuard),
    (0, policies_guard_1.CheckPolicies)((ability) => ability.can(common_type_1.Action.Delete, vendor_entity_1.Vendor)),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VendorController.prototype, "permanentlyDelete", null);
exports.VendorController = VendorController = __decorate([
    (0, swagger_1.ApiTags)(className),
    (0, common_1.Controller)(className),
    __metadata("design:paramtypes", [vendor_service_1.VendorService])
], VendorController);
//# sourceMappingURL=vendor.controller.js.map