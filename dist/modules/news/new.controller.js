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
exports.NewController = void 0;
const openapi = require("@nestjs/swagger");
const jwt_access_token_guard_1 = require("../auth/guards/jwt-access-token.guard");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const auth_decorator_1 = require("../../decorators/auth.decorator");
const create_new_dto_1 = require("./dto/create-new.dto");
const req_new_dto_1 = require("./dto/req.new.dto");
const update_new_dto_1 = require("./dto/update-new.dto");
const new_service_1 = require("./new.service");
const className = 'new';
let NewController = class NewController {
    constructor(mainService) {
        this.mainService = mainService;
    }
    async create(body, req) {
        const { user } = req;
        return this.mainService.createModify(body, user);
    }
    findAll(query, req) {
        const { user } = req;
        return this.mainService.getAll(query, user);
    }
    findOne(id) {
        return this.mainService.findOne(id);
    }
    update(id, updateTopicDto) {
        return this.mainService.update(id, updateTopicDto);
    }
    remove(id) {
        return this.mainService.remove(id);
    }
};
exports.NewController = NewController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: require("../shared/entities/new.entity").New }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_new_dto_1.CreateNewDto, Object]),
    __metadata("design:returntype", Promise)
], NewController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, auth_decorator_1.Public)(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_new_dto_1.CMSGetNewDto, Object]),
    __metadata("design:returntype", void 0)
], NewController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NewController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_new_dto_1.UpdateNewDto]),
    __metadata("design:returntype", void 0)
], NewController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NewController.prototype, "remove", null);
exports.NewController = NewController = __decorate([
    (0, common_1.Controller)(className),
    (0, swagger_1.ApiTags)(className),
    __metadata("design:paramtypes", [new_service_1.NewService])
], NewController);
//# sourceMappingURL=new.controller.js.map