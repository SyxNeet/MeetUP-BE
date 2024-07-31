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
exports.AppUserService = void 0;
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const status_enum_1 = require("../../../shared/enums/status.enum");
const wallet_service_1 = require("../wallets/wallet.service");
let AppUserService = class AppUserService {
    constructor(configService, cacheService, users_repository, walletService) {
        this.configService = configService;
        this.cacheService = cacheService;
        this.users_repository = users_repository;
        this.walletService = walletService;
    }
    async updateFirstDeal(user) {
        try {
            await this.users_repository.update(user?._id, {
                isFirstOrder: false
            });
            return {
                messager: "success"
            };
        }
        catch (error) {
            throw error;
        }
    }
    async deleteAccount(user) {
        try {
            await this.users_repository.update(user?._id, {
                is_active: status_enum_1.EStatus.delete
            });
            return {
                messager: "success"
            };
        }
        catch (error) {
            throw error;
        }
    }
    async getPay(user) {
        const listPay = await this.walletService.getAllWallet(user);
        if (listPay) {
            return [
                ...listPay.map(item => ({
                    id: item?._id,
                    title: item?.vpc_CardNum,
                    vpc_Card: item?.vpc_Card
                })),
                {
                    id: "onepay",
                    title: "Visa Card"
                },
                {
                    id: "APPLEPAY",
                    title: "Apple Pay"
                }
            ];
        }
        else {
            return [
                {
                    id: "onepay",
                    title: "Visa Card"
                },
                {
                    id: "APPLEPAY",
                    title: "Apple Pay"
                }
            ];
        }
    }
};
exports.AppUserService = AppUserService;
exports.AppUserService = AppUserService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __param(2, (0, common_1.Inject)('UsersRepositoryInterface')),
    __param(3, (0, common_1.Inject)((0, common_1.forwardRef)(() => wallet_service_1.AppWalletService))),
    __metadata("design:paramtypes", [config_1.ConfigService, Object, Object, wallet_service_1.AppWalletService])
], AppUserService);
//# sourceMappingURL=user.service.js.map