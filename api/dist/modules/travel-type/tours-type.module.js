"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourTypeModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tour_type_entity_1 = require("./entities/tour.type.entity");
const travel_type_service_1 = require("./travel-type.service");
const travel_type_controller_1 = require("./travel-type.controller");
const tour_type_repository_1 = require("../../repositories/tour-type.repository");
let TourTypeModule = class TourTypeModule {
};
exports.TourTypeModule = TourTypeModule;
exports.TourTypeModule = TourTypeModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_type_entity_1.TourType.name,
                    useFactory: tour_type_entity_1.TourTypeSchemaFactory,
                },
            ]),
        ],
        controllers: [travel_type_controller_1.ToursTypeController],
        providers: [
            travel_type_service_1.ToursTypeService,
            { provide: 'TourTypeRepositoryInterface', useClass: tour_type_repository_1.TourTypeRepository },
        ],
        exports: [travel_type_service_1.ToursTypeService]
    })
], TourTypeModule);
//# sourceMappingURL=tours-type.module.js.map