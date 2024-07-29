"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TripadvisorModule = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const tripadvisor_controller_1 = require("./tripadvisor.controller");
const tripadvisor_service_1 = require("./tripadvisor.service");
const tours_module_1 = require("../tours/tours.module");
const tour_repository_1 = require("../shared/repositories/tour.repository");
const tour_entity_1 = require("../shared/entities/tour.entity");
const mongoose_1 = require("@nestjs/mongoose");
let TripadvisorModule = class TripadvisorModule {
};
exports.TripadvisorModule = TripadvisorModule;
exports.TripadvisorModule = TripadvisorModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_entity_1.Tour.name,
                    useFactory: tour_entity_1.TourSchemaFactory,
                },
            ]),
            axios_1.HttpModule,
            tours_module_1.ToursModule,
        ],
        controllers: [tripadvisor_controller_1.TripadvisorController],
        providers: [
            tripadvisor_service_1.TripadvisorService,
            { provide: 'ToursRepositoryInterface', useClass: tour_repository_1.TourRepository },
        ],
        exports: [
            tripadvisor_service_1.TripadvisorService
        ]
    })
], TripadvisorModule);
//# sourceMappingURL=tripadvisor.module.js.map