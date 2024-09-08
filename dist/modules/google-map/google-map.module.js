"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleMapModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const google_map_controller_1 = require("./google-map.controller");
const google_map_service_1 = require("./google-map.service");
const axios_1 = require("@nestjs/axios");
const tour_repository_1 = require("../shared/repositories/tour.repository");
const mongoose_1 = require("@nestjs/mongoose");
const tour_entity_1 = require("../shared/entities/tour.entity");
const tours_module_1 = require("../tours/tours.module");
const rabbitmq_module_1 = require("../rabbitmq/rabbitmq.module");
let GoogleMapModule = class GoogleMapModule {
};
exports.GoogleMapModule = GoogleMapModule;
exports.GoogleMapModule = GoogleMapModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_entity_1.Tour.name,
                    useFactory: tour_entity_1.TourSchemaFactory,
                },
            ]),
            config_1.ConfigModule,
            axios_1.HttpModule,
            tours_module_1.ToursModule,
            rabbitmq_module_1.RabbitMqModule,
        ],
        controllers: [google_map_controller_1.GoogleMapController],
        providers: [
            google_map_service_1.GoogleMapService,
            { provide: 'ToursRepositoryInterface', useClass: tour_repository_1.TourRepository },
        ],
        exports: [google_map_service_1.GoogleMapService]
    })
], GoogleMapModule);
//# sourceMappingURL=google-map.module.js.map