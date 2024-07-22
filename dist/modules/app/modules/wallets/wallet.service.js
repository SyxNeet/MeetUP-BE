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
exports.AppWalletService = void 0;
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
let AppWalletService = class AppWalletService {
    constructor(cacheService, main_repository) {
        this.cacheService = cacheService;
        this.main_repository = main_repository;
    }
    async getAllWallet(user) {
        return this.main_repository.findAllNoCount({
            userId: user?._id
        });
    }
    async createWallet(pay_data, orderId) {
        console.log('pay_data', pay_data);
        if (pay_data?.vpc_TokenNum && pay_data?.vpc_TokenExp) {
            const checkExists = await this.main_repository.findOneByCondition({
                vpc_TokenNum: pay_data?.vpc_TokenNum
            });
            if (!checkExists) {
                this.main_repository.create({
                    vpc_TokenNum: pay_data?.vpc_TokenNum,
                    vpc_TokenExp: pay_data?.vpc_TokenExp,
                    vpc_Card: pay_data?.vpc_Card,
                    vpc_CardUid: pay_data?.vpc_CardUid,
                    vpc_CardNum: pay_data?.vpc_CardNum,
                    vpc_ItaBank: pay_data?.vpc_ItaBank,
                    status: "success",
                    userId: orderId?.customer_id,
                    type: "onepay",
                });
            }
        }
        return true;
    }
    async getOneWallet(id) {
        const checkExists = await this.main_repository.findOneById(id);
        if (checkExists) {
            return checkExists;
        }
        else {
            return null;
        }
    }
};
exports.AppWalletService = AppWalletService;
exports.AppWalletService = AppWalletService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __param(1, (0, common_1.Inject)('WalletRepositoryInterface')),
    __metadata("design:paramtypes", [Object, Object])
], AppWalletService);
//# sourceMappingURL=wallet.service.js.map