"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourWeatherModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const weather_entity_1 = require("./entities/weather.entity");
const weather_service_1 = require("./weather.service");
const tour_weather_repository_1 = require("../shared/repositories/tour-weather.repository");
const tours_module_1 = require("../tours/tours.module");
const axios_1 = require("@nestjs/axios");
let TourWeatherModule = class TourWeatherModule {
};
exports.TourWeatherModule = TourWeatherModule;
exports.TourWeatherModule = TourWeatherModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: weather_entity_1.TourWeather.name,
                    useFactory: weather_entity_1.TourWeatherSchemaFactory,
                },
            ]),
            tours_module_1.ToursModule,
            axios_1.HttpModule,
        ],
        controllers: [],
        providers: [
            weather_service_1.ToursWeatherService,
            { provide: 'TourWeatherRepositoryInterface', useClass: tour_weather_repository_1.TourWeatherRepository },
        ],
        exports: [weather_service_1.ToursWeatherService]
    })
], TourWeatherModule);
//# sourceMappingURL=weather.module.js.map