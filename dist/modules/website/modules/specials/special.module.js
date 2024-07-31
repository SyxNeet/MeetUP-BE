"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppSpecialModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const special_service_1 = require("./special.service");
const special_controller_1 = require("./special.controller");
const special_entity_1 = require("../../../shared/entities/special.entity");
const special_repository_1 = require("../../../specials/repositories/special.repository");
let AppSpecialModule = class AppSpecialModule {
};
exports.AppSpecialModule = AppSpecialModule;
exports.AppSpecialModule = AppSpecialModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: special_entity_1.Special.name,
                    useFactory: special_entity_1.SpecialSchemaFactory,
                },
            ]),
        ],
        controllers: [special_controller_1.AppSpecialController],
        providers: [
            special_service_1.AppSpecialService,
            { provide: 'SpecialRepositoryInterface', useClass: special_repository_1.SpecialRepository },
        ],
        exports: [special_service_1.AppSpecialService]
    })
], AppSpecialModule);
//# sourceMappingURL=special.module.js.map