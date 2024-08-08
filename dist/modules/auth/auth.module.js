"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const users_module_1 = require("../users/users.module");
const auth_service_1 = require("./auth.service");
const jwt_access_token_strategy_1 = require("./strategies/jwt-access-token.strategy");
const jwt_refresh_token_strategy_1 = require("./strategies/jwt-refresh-token.strategy");
const local_strategy_1 = require("./strategies/local.strategy");
const auth_controller_1 = require("./auth.controller");
const passport_1 = require("@nestjs/passport");
const axios_1 = require("@nestjs/axios");
const otp_repository_1 = require("./repositories/otp.repository");
const mongoose_1 = require("@nestjs/mongoose");
const otp_entity_1 = require("../shared/entities/otp.entity");
const vendor_entity_1 = require("../vendor/entities/vendor.entity");
const vendor_repository_1 = require("../shared/repositories/vendor.repository");
const order_module_1 = require("../app/modules/orders/order.module");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            users_module_1.UsersModule,
            passport_1.PassportModule,
            axios_1.HttpModule,
            jwt_1.JwtModule.register({}),
            mongoose_1.MongooseModule.forFeature([
                { name: otp_entity_1.Otp.name, schema: otp_entity_1.OtpSchema },
                { name: vendor_entity_1.Vendor.name, schema: vendor_entity_1.VendorSchema },
            ]),
            order_module_1.AppOrderModule,
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [
            common_1.Logger,
            auth_service_1.AuthService,
            local_strategy_1.LocalStrategy,
            jwt_access_token_strategy_1.JwtAccessTokenStrategy,
            jwt_refresh_token_strategy_1.JwtRefreshTokenStrategy,
            { provide: 'OtpRepositoryInterface', useClass: otp_repository_1.OtpRepository },
            { provide: 'VendorRepositoryInterface', useClass: vendor_repository_1.VendorRepository },
        ],
        exports: [
            auth_service_1.AuthService
        ]
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map