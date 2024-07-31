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
exports.WifiController = void 0;
const openapi = require("@nestjs/swagger");
const jwt_access_token_guard_1 = require("../../../auth/guards/jwt-access-token.guard");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_wifi_dto_1 = require("./dto/create-wifi.dto");
const req_wifi_dto_1 = require("./dto/req.wifi.dto");
const update_wifi_dto_1 = require("./dto/update-wifi.dto");
const wifi_service_1 = require("./wifi.service");
const className = 'wifi';
let WifiController = class WifiController {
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
exports.WifiController = WifiController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: require("../../../shared/entities/wifi.entity").Wifi }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_wifi_dto_1.CreateWifiDto, Object]),
    __metadata("design:returntype", Promise)
], WifiController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [req_wifi_dto_1.SearchWifiDto, Object]),
    __metadata("design:returntype", void 0)
], WifiController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("../../../shared/entities/wifi.entity").Wifi }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WifiController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("../../../shared/entities/wifi.entity").Wifi }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_wifi_dto_1.UpdateWifiDto]),
    __metadata("design:returntype", void 0)
], WifiController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WifiController.prototype, "remove", null);
exports.WifiController = WifiController = __decorate([
    (0, common_1.Controller)(className),
    (0, swagger_1.ApiTags)(className),
    __metadata("design:paramtypes", [wifi_service_1.WifiService])
], WifiController);
//# sourceMappingURL=wifi.controller.js.map