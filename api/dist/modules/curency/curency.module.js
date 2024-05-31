"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurencyModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const curency_controller_1 = require("./curency.controller");
const curency_service_1 = require("./curency.service");
const curency_entity_1 = require("./entities/curency.entity");
const curency_repository_1 = require("../shared/repositories/curency.repository");
let CurencyModule = class CurencyModule {
};
exports.CurencyModule = CurencyModule;
exports.CurencyModule = CurencyModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: curency_entity_1.Curency.name,
                    useFactory: curency_entity_1.CurencySchemaFactory,
                    inject: [],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([]),
                    ],
                },
            ]),
        ],
        controllers: [curency_controller_1.CurencyController],
        providers: [
            curency_service_1.CurencyService,
            { provide: 'CurencyRepositoryInterface', useClass: curency_repository_1.CurencyRepository },
        ],
        exports: [curency_service_1.CurencyService]
    })
], CurencyModule);
//# sourceMappingURL=curency.module.js.map