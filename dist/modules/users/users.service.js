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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const user_roles_service_1 = require("../user-roles/user-roles.service");
const user_role_entity_1 = require("../user-roles/entities/user-role.entity");
let UsersService = class UsersService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(users_repository, user_roles_service) {
        super(users_repository);
        this.users_repository = users_repository;
        this.user_roles_service = user_roles_service;
    }
    async create(create_dto) {
        let user_role = await this.user_roles_service.findOneByCondition({
            name: user_role_entity_1.USER_ROLE.USER,
        });
        if (!user_role) {
            user_role = await this.user_roles_service.create({
                name: user_role_entity_1.USER_ROLE.USER,
            });
        }
        const user = await this.users_repository.create({
            ...create_dto,
            role: user_role,
        });
        return user;
    }
    async findAll(filter, projection, options) {
        let queryFilter = {};
        if (filter?.name) {
            queryFilter.name = { $regex: new RegExp(filter?.name, 'i') };
        }
        return await this.users_repository.findAllWithSubFields(queryFilter, projection, options, ['role', 'provider_code']);
    }
    async getUserByEmail(email) {
        try {
            const user = await this.users_repository.findOneByCondition({ email });
            if (!user) {
                throw new common_1.NotFoundException();
            }
            return user;
        }
        catch (error) {
            throw error;
        }
    }
    async getUserWithRole(user_id) {
        try {
            return await this.users_repository.getUserWithRole(user_id);
        }
        catch (error) {
            throw error;
        }
    }
    async setCurrentRefreshToken(id, hashed_token) {
        try {
            await this.users_repository.update(id, {
                current_refresh_token: hashed_token,
            });
        }
        catch (error) {
            throw error;
        }
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('UsersRepositoryInterface')),
    __metadata("design:paramtypes", [Object, user_roles_service_1.UserRolesService])
], UsersService);
//# sourceMappingURL=users.service.js.map