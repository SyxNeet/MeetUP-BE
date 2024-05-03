"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TravelTypeModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const travel_type_entity_1 = require("./entities/travel.type.entity");
const travel_type_service_1 = require("./travel-type.service");
const travel_type_controller_1 = require("./travel-type.controller");
const travel_type_repository_1 = require("../shared/repositories/travel-type.repository");
let TravelTypeModule = class TravelTypeModule {
};
exports.TravelTypeModule = TravelTypeModule;
exports.TravelTypeModule = TravelTypeModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: travel_type_entity_1.TravelType.name,
                    useFactory: travel_type_entity_1.TravelTypeSchemaFactory,
                },
            ]),
        ],
        controllers: [travel_type_controller_1.TravelTypeController],
        providers: [
            travel_type_service_1.TravelTypeService,
            { provide: 'TravelTypeRepositoryInterface', useClass: travel_type_repository_1.TravelTypeRepository },
        ],
        exports: [travel_type_service_1.TravelTypeService]
    })
], TravelTypeModule);
//# sourceMappingURL=travel-type.module.js.map