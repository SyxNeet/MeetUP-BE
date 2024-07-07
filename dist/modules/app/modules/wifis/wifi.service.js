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
exports.AppWifiService = void 0;
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
let AppWifiService = class AppWifiService {
    constructor(main_repository, cacheService) {
        this.main_repository = main_repository;
        this.cacheService = cacheService;
    }
    async getCode(query) {
        const provider_wifi = await this.main_repository.findOneByCondition({
            name: query.name
        });
        if (provider_wifi) {
            return provider_wifi.vendorId;
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
};
exports.AppWifiService = AppWifiService;
exports.AppWifiService = AppWifiService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('WifiRepositoryInterface')),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, Object])
], AppWifiService);
//# sourceMappingURL=wifi.service.js.map