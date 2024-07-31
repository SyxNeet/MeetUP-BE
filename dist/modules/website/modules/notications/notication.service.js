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
exports.AppNoticationService = void 0;
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let AppNoticationService = class AppNoticationService {
    constructor(configService, cacheService, main_repository, firebaseToken_repository) {
        this.configService = configService;
        this.cacheService = cacheService;
        this.main_repository = main_repository;
        this.firebaseToken_repository = firebaseToken_repository;
    }
    async addTokenNotication(token, user) {
        try {
            const tokenIntoken = await this.firebaseToken_repository.findOneByCondition({
                userId: user?._id,
                token: token,
            });
            if (tokenIntoken) {
                await this.firebaseToken_repository.update(tokenIntoken?._id, {
                    timestamp: new Date().valueOf()
                });
            }
            else {
                await this.firebaseToken_repository.create({
                    userId: user?._id,
                    token: token,
                    timestamp: Math.floor(Date.now() / 1000) | 0
                });
            }
            return {
                messager: "success"
            };
        }
        catch (error) {
            throw error;
        }
    }
    async getNotication(query, user) {
        const { page, limit, ...filter } = query;
        let options = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
            sort: {
                created_at: -1,
            }
        };
        return await this.main_repository.findAll({
            userId: user?._id
        }, null, options);
    }
    async readNotication(body, user) {
        try {
            if (body.id == "all") {
                await this.main_repository.updateCondition({
                    userId: user?._id,
                    is_read: false
                }, {
                    is_read: true
                });
            }
            else {
                await this.main_repository.updateCondition({
                    userId: user?._id,
                    _id: body.id,
                    is_read: false
                }, {
                    is_read: true
                });
            }
            return true;
        }
        catch (error) {
            return false;
        }
    }
};
exports.AppNoticationService = AppNoticationService;
exports.AppNoticationService = AppNoticationService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __param(2, (0, common_1.Inject)('NoticationRepositoryInterface')),
    __param(3, (0, common_1.Inject)('FirebaseTokenRepositoryInterface')),
    __metadata("design:paramtypes", [config_1.ConfigService, Object, Object, Object])
], AppNoticationService);
//# sourceMappingURL=notication.service.js.map