"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpecialModule = void 0;
const curency_module_1 = require("../curency/curency.module");
const tour_repository_1 = require("../shared/repositories/tour.repository");
const tour_price_module_1 = require("../tour-prices/tour-price.module");
const tour_entity_1 = require("../shared/entities/tour.entity");
const weather_module_1 = require("../weathers/weather.module");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const special_controller_1 = require("./special.controller");
const special_service_1 = require("./special.service");
const special_entity_1 = require("../shared/entities/special.entity");
const special_repository_1 = require("./repositories/special.repository");
let SpecialModule = class SpecialModule {
};
exports.SpecialModule = SpecialModule;
exports.SpecialModule = SpecialModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: special_entity_1.Special.name, schema: special_entity_1.SpecialSchema },
                { name: tour_entity_1.Tour.name, schema: tour_entity_1.TourSchema },
            ]),
            curency_module_1.CurencyModule,
            tour_price_module_1.TourPriceModule,
            weather_module_1.TourWeatherModule,
        ],
        controllers: [special_controller_1.SpecialController],
        providers: [
            special_service_1.SpecialService,
            {
                provide: 'SpecialRepositoryInterface',
                useClass: special_repository_1.SpecialRepository,
            },
            { provide: 'ToursRepositoryInterface', useClass: tour_repository_1.TourRepository },
        ],
        exports: [special_service_1.SpecialService]
    })
], SpecialModule);
//# sourceMappingURL=special.module.js.map