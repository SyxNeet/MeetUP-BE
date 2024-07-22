"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppUserModule = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const user_controller_1 = require("./user.controller");
const user_service_1 = require("./user.service");
const user_entity_1 = require("../../../shared/entities/user.entity");
const users_repository_1 = require("./repositories/users.repository");
const wallet_module_1 = require("../wallets/wallet.module");
let AppUserModule = class AppUserModule {
};
exports.AppUserModule = AppUserModule;
exports.AppUserModule = AppUserModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: user_entity_1.User.name,
                    useFactory: user_entity_1.UserSchemaFactory,
                },
            ]),
            axios_1.HttpModule,
            (0, common_1.forwardRef)(() => wallet_module_1.AppWalletModule),
        ],
        controllers: [user_controller_1.AppUserController],
        providers: [
            user_service_1.AppUserService,
            { provide: 'UsersRepositoryInterface', useClass: users_repository_1.UsersRepository },
        ],
        exports: [user_service_1.AppUserService]
    })
], AppUserModule);
//# sourceMappingURL=user.module.js.map