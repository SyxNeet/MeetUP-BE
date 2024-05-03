"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourScheduleModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tour_schedule_repository_1 = require("../shared/repositories/tour-schedule.repository");
const tour_schedule_entity_1 = require("./entities/tour.schedule.entity");
const tour_schedule_controller_1 = require("./tour-schedule.controller");
const tour_schedule_service_1 = require("./tour-schedule.service");
let TourScheduleModule = class TourScheduleModule {
};
exports.TourScheduleModule = TourScheduleModule;
exports.TourScheduleModule = TourScheduleModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_schedule_entity_1.TourSchedule.name,
                    useFactory: tour_schedule_entity_1.TourScheduleSchemaFactory,
                    inject: [],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([]),
                    ],
                },
            ]),
        ],
        controllers: [tour_schedule_controller_1.TourScheduleController],
        providers: [
            tour_schedule_service_1.TourScheduleService,
            { provide: 'TourScheduleRepositoryInterface', useClass: tour_schedule_repository_1.TourScheduleRepository },
        ],
        exports: [tour_schedule_service_1.TourScheduleService]
    })
], TourScheduleModule);
//# sourceMappingURL=tour-schedule.module.js.map