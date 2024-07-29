"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationModule = void 0;
const curency_module_1 = require("../curency/curency.module");
const tour_repository_1 = require("../shared/repositories/tour.repository");
const tour_price_module_1 = require("../tour-prices/tour-price.module");
const tour_entity_1 = require("../shared/entities/tour.entity");
const weather_module_1 = require("../weathers/weather.module");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const location_controller_1 = require("./location.controller");
const location_service_1 = require("./location.service");
const location_entity_1 = require("../shared/entities/location.entity");
const location_repository_1 = require("./repositories/location.repository");
let LocationModule = class LocationModule {
};
exports.LocationModule = LocationModule;
exports.LocationModule = LocationModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: location_entity_1.Location.name,
                    useFactory: location_entity_1.LocationSchemaFactory,
                },
                {
                    name: tour_entity_1.Tour.name,
                    useFactory: tour_entity_1.TourSchemaFactory,
                },
            ]),
            curency_module_1.CurencyModule,
            tour_price_module_1.TourPriceModule,
            weather_module_1.TourWeatherModule,
        ],
        controllers: [location_controller_1.LocationController],
        providers: [
            location_service_1.LocationService,
            { provide: 'ToursRepositoryInterface', useClass: tour_repository_1.TourRepository },
            {
                provide: 'LocationRepositoryInterface',
                useClass: location_repository_1.LocationRepository,
            },
        ],
        exports: [location_service_1.LocationService]
    })
], LocationModule);
//# sourceMappingURL=location.module.js.map