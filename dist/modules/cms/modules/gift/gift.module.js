"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GiftModule = void 0;
const curency_module_1 = require("../../../curency/curency.module");
const tour_repository_1 = require("../../../shared/repositories/tour.repository");
const tour_price_module_1 = require("../../../tour-prices/tour-price.module");
const tour_entity_1 = require("../../../shared/entities/tour.entity");
const weather_module_1 = require("../../../weathers/weather.module");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const gift_controller_1 = require("./gift.controller");
const gift_service_1 = require("./gift.service");
const gift_entity_1 = require("../../../shared/entities/gift.entity");
const gift_repository_1 = require("./repositories/gift.repository");
let GiftModule = class GiftModule {
};
exports.GiftModule = GiftModule;
exports.GiftModule = GiftModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: gift_entity_1.Gift.name,
                    useFactory: gift_entity_1.GiftSchemaFactory,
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
        controllers: [gift_controller_1.GiftController],
        providers: [
            gift_service_1.GiftService,
            { provide: 'ToursRepositoryInterface', useClass: tour_repository_1.TourRepository },
            {
                provide: 'GiftRepositoryInterface',
                useClass: gift_repository_1.GiftRepository,
            },
        ],
        exports: [gift_service_1.GiftService]
    })
], GiftModule);
//# sourceMappingURL=gift.module.js.map