"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourServiceModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tour_service_entity_1 = require("./entities/tour.service.entity");
const tour_service_service_1 = require("./tour-service.service");
const tour_service_repository_1 = require("./repositories/tour-service.repository");
let TourServiceModule = class TourServiceModule {
};
exports.TourServiceModule = TourServiceModule;
exports.TourServiceModule = TourServiceModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_service_entity_1.TourService.name,
                    useFactory: tour_service_entity_1.TourServiceSchemaFactory,
                    inject: [],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([]),
                    ],
                },
            ]),
        ],
        controllers: [],
        providers: [
            tour_service_service_1.TourServiceService,
            { provide: 'TourServiceRepositoryInterface', useClass: tour_service_repository_1.TourServiceRepository },
        ],
        exports: [tour_service_service_1.TourServiceService]
    })
], TourServiceModule);
//# sourceMappingURL=tour-service.module.js.map