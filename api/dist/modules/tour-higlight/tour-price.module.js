"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourPriceModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tour_price_repository_1 = require("../../repositories/tour-price.repository");
const tour_price_entity_1 = require("./entities/tour.price.entity");
const tour_price_controller_1 = require("./tour-price.controller");
const tour_price_service_1 = require("./tour-price.service");
let TourPriceModule = class TourPriceModule {
};
exports.TourPriceModule = TourPriceModule;
exports.TourPriceModule = TourPriceModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_price_entity_1.TourPrice.name,
                    useFactory: tour_price_entity_1.TourPriceSchemaFactory,
                    inject: [],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([]),
                    ],
                },
            ]),
        ],
        controllers: [tour_price_controller_1.TourPriceController],
        providers: [
            tour_price_service_1.TourPriceService,
            { provide: 'TourPriceRepositoryInterface', useClass: tour_price_repository_1.TourPriceRepository },
        ],
        exports: [tour_price_service_1.TourPriceService]
    })
], TourPriceModule);
//# sourceMappingURL=tour-price.module.js.map