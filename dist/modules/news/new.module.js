"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewModule = void 0;
const curency_module_1 = require("../curency/curency.module");
const tour_price_module_1 = require("../tour-prices/tour-price.module");
const weather_module_1 = require("../weathers/weather.module");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const new_controller_1 = require("./new.controller");
const new_service_1 = require("./new.service");
const new_entity_1 = require("../shared/entities/new.entity");
const new_repository_1 = require("./repositories/new.repository");
let NewModule = class NewModule {
};
exports.NewModule = NewModule;
exports.NewModule = NewModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: new_entity_1.New.name,
                    useFactory: new_entity_1.NewSchemaFactory,
                },
            ]),
            curency_module_1.CurencyModule,
            tour_price_module_1.TourPriceModule,
            weather_module_1.TourWeatherModule,
        ],
        controllers: [new_controller_1.NewController],
        providers: [
            new_service_1.NewService,
            {
                provide: 'NewRepositoryInterface',
                useClass: new_repository_1.NewRepository,
            },
        ],
        exports: [new_service_1.NewService]
    })
], NewModule);
//# sourceMappingURL=new.module.js.map