"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseTokenModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const firebase_controller_1 = require("./firebase.controller");
const firebase_sevice_1 = require("./firebase.sevice");
const firebase_token_entity_1 = require("../shared/entities/firebase-token.entity");
const curency_repository_1 = require("./repositorires/curency.repository");
let FirebaseTokenModule = class FirebaseTokenModule {
};
exports.FirebaseTokenModule = FirebaseTokenModule;
exports.FirebaseTokenModule = FirebaseTokenModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: firebase_token_entity_1.FirebaseToken.name,
                    useFactory: firebase_token_entity_1.FirebaseTokenSchemaFactory,
                    inject: [],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([]),
                    ],
                },
            ]),
        ],
        controllers: [firebase_controller_1.FirebaseTokenController],
        providers: [
            firebase_sevice_1.FirebaseTokenService,
            { provide: 'FirebaseTokenRepositoryInterface', useClass: curency_repository_1.FirebaseTokenRepository },
        ],
        exports: [firebase_sevice_1.FirebaseTokenService]
    })
], FirebaseTokenModule);
//# sourceMappingURL=firebase.module.js.map