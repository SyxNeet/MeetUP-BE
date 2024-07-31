"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppNoticationModule = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const notication_controller_1 = require("./notication.controller");
const notication_service_1 = require("./notication.service");
const firebase_token_entity_1 = require("../../../shared/entities/firebase-token.entity");
const firebase_token_repository_1 = require("./repositories/firebase-token.repository");
const notication_entity_1 = require("../../../shared/entities/notication.entity");
const notication_repository_1 = require("./repositories/notication.repository");
let AppNoticationModule = class AppNoticationModule {
};
exports.AppNoticationModule = AppNoticationModule;
exports.AppNoticationModule = AppNoticationModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: firebase_token_entity_1.FirebaseToken.name,
                    useFactory: firebase_token_entity_1.FirebaseTokenSchemaFactory,
                },
                {
                    name: notication_entity_1.Notication.name,
                    useFactory: notication_entity_1.NoticationSchemaFactory,
                },
            ]),
            axios_1.HttpModule,
        ],
        controllers: [notication_controller_1.AppNoticationController],
        providers: [
            notication_service_1.AppNoticationService,
            { provide: 'FirebaseTokenRepositoryInterface', useClass: firebase_token_repository_1.FirebaseTokenRepository },
            { provide: 'NoticationRepositoryInterface', useClass: notication_repository_1.NoticationRepository },
        ],
        exports: [notication_service_1.AppNoticationService]
    })
], AppNoticationModule);
//# sourceMappingURL=notication.module.js.map