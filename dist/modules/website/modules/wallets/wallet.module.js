"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppWalletModule = void 0;
const curency_module_1 = require("../../../curency/curency.module");
const wallet_entity_1 = require("../../../shared/entities/wallet.entity");
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const wallet_repository_1 = require("./repositories/wallet.repository");
const wallet_service_1 = require("./wallet.service");
let AppWalletModule = class AppWalletModule {
};
exports.AppWalletModule = AppWalletModule;
exports.AppWalletModule = AppWalletModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: wallet_entity_1.Wallet.name,
                    useFactory: wallet_entity_1.WalletSchemaFactory,
                },
            ]),
            axios_1.HttpModule,
            curency_module_1.CurencyModule,
        ],
        controllers: [],
        providers: [
            wallet_service_1.AppWalletService,
            { provide: 'WalletRepositoryInterface', useClass: wallet_repository_1.WalletRepository },
        ],
        exports: [wallet_service_1.AppWalletService]
    })
], AppWalletModule);
//# sourceMappingURL=wallet.module.js.map