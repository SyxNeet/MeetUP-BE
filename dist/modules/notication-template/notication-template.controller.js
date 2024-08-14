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
exports.NoticationTemplateController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const auth_decorator_1 = require("../../decorators/auth.decorator");
const notication_template_service_1 = require("./notication-template.service");
const create_notication_template_dto_1 = require("./dto/create-notication-template.dto");
const jwt_access_token_guard_1 = require("../auth/guards/jwt-access-token.guard");
const req_notication_template_dto_1 = require("./dto/req.notication-template.dto");
const update_notication_template_dto_1 = require("./dto/update-notication-template.dto");
const className = 'notication-template';
let NoticationTemplateController = class NoticationTemplateController {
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
    sendNoti(id) {
        return this.mainService.sendNoti(id);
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
exports.NoticationTemplateController = NoticationTemplateController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: require("../shared/entities/notication-template.entity").NoticationTemplate }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_notication_template_dto_1.CreateNoticationTemplateDto, Object]),
    __metadata("design:returntype", Promise)
], NoticationTemplateController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, auth_decorator_1.Public)(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_notication_template_dto_1.CMSGetNoticationTemplateDto, Object]),
    __metadata("design:returntype", void 0)
], NoticationTemplateController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('send/:id'),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NoticationTemplateController.prototype, "sendNoti", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NoticationTemplateController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_notication_template_dto_1.UpdateNoticationTemplateDto]),
    __metadata("design:returntype", void 0)
], NoticationTemplateController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NoticationTemplateController.prototype, "remove", null);
exports.NoticationTemplateController = NoticationTemplateController = __decorate([
    (0, common_1.Controller)(className),
    (0, swagger_1.ApiTags)(className),
    __metadata("design:paramtypes", [notication_template_service_1.NoticationTemplateService])
], NoticationTemplateController);
//# sourceMappingURL=notication-template.controller.js.map