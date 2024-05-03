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
exports.UserRolesController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const user_roles_service_1 = require("./user-roles.service");
const create_user_role_dto_1 = require("./dto/create-user-role.dto");
const update_user_role_dto_1 = require("./dto/update-user-role.dto");
const mongoose_class_serializer_interceptor_1 = require("../../interceptors/mongoose-class-serializer.interceptor");
const user_role_entity_1 = require("./entities/user-role.entity");
const swagger_1 = require("@nestjs/swagger");
let UserRolesController = class UserRolesController {
    constructor(user_roles_service) {
        this.user_roles_service = user_roles_service;
    }
    create(create_user_role_dto) {
        return this.user_roles_service.create(create_user_role_dto);
    }
    findAll() {
        return this.user_roles_service.findAll();
    }
    findOne(id) {
        return this.user_roles_service.findOne(id);
    }
    update(id, update_user_role_dto) {
        return this.user_roles_service.update(id, update_user_role_dto);
    }
    remove(id) {
        return this.user_roles_service.remove(id);
    }
};
exports.UserRolesController = UserRolesController;
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./entities/user-role.entity").UserRole }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_role_dto_1.CreateUserRoleDto]),
    __metadata("design:returntype", void 0)
], UserRolesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UserRolesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/user-role.entity").UserRole }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UserRolesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/user-role.entity").UserRole }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_role_dto_1.UpdateUserRoleDto]),
    __metadata("design:returntype", void 0)
], UserRolesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UserRolesController.prototype, "remove", null);
exports.UserRolesController = UserRolesController = __decorate([
    (0, common_1.Controller)('user-roles'),
    (0, swagger_1.ApiTags)('user-roles'),
    (0, common_1.UseInterceptors)((0, mongoose_class_serializer_interceptor_1.default)(user_role_entity_1.UserRole)),
    __metadata("design:paramtypes", [user_roles_service_1.UserRolesService])
], UserRolesController);
//# sourceMappingURL=user-roles.controller.js.map