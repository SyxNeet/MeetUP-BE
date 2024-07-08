"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppGiftModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const curency_module_1 = require("../../../curency/curency.module");
const gift_service_1 = require("./gift.service");
const gift_entity_1 = require("../../../shared/entities/gift.entity");
const gift_repository_1 = require("../../../shared/repositories/gift.repository");
const gift_controller_1 = require("./gift.controller");
const tours_module_1 = require("../../../tours/tours.module");
let AppGiftModule = class AppGiftModule {
};
exports.AppGiftModule = AppGiftModule;
exports.AppGiftModule = AppGiftModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: gift_entity_1.Gift.name,
                    useFactory: gift_entity_1.GiftSchemaFactory,
                },
            ]),
            curency_module_1.CurencyModule,
            tours_module_1.ToursModule,
        ],
        controllers: [
            gift_controller_1.AppGiftController
        ],
        providers: [
            gift_service_1.AppGiftService,
            { provide: 'GiftRepositoryInterface', useClass: gift_repository_1.GiftRepository },
        ],
        exports: [
            gift_service_1.AppGiftService
        ]
    })
], AppGiftModule);
//# sourceMappingURL=gift.module.js.map