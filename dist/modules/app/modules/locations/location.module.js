"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppLocationModule = void 0;
const location_entity_1 = require("../../../shared/entities/location.entity");
const location_repository_1 = require("../../../locations/repositories/location.repository");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const location_service_1 = require("./location.service");
const location_controller_1 = require("./location.controller");
const axios_1 = require("@nestjs/axios");
const gift_entity_1 = require("../../../shared/entities/gift.entity");
const gift_repository_1 = require("../../../shared/repositories/gift.repository");
const curency_module_1 = require("../../../curency/curency.module");
let AppLocationModule = class AppLocationModule {
};
exports.AppLocationModule = AppLocationModule;
exports.AppLocationModule = AppLocationModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: location_entity_1.Location.name,
                    useFactory: location_entity_1.LocationSchemaFactory,
                },
                {
                    name: gift_entity_1.Gift.name,
                    useFactory: gift_entity_1.GiftSchemaFactory,
                },
            ]),
            axios_1.HttpModule,
            curency_module_1.CurencyModule,
        ],
        controllers: [location_controller_1.AppLocationController],
        providers: [
            location_service_1.AppLocationService,
            { provide: 'LocationRepositoryInterface', useClass: location_repository_1.LocationRepository },
            { provide: 'GiftRepositoryInterface', useClass: gift_repository_1.GiftRepository },
        ],
        exports: [location_service_1.AppLocationService]
    })
], AppLocationModule);
//# sourceMappingURL=location.module.js.map