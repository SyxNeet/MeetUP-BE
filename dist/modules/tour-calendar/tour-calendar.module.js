"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourCalendarModule = void 0;
const tour_calendar_repository_1 = require("../shared/repositories/tour-calendar.repository");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tour_calendar_entity_1 = require("./entities/tour-calendar.entity");
const tour_calendar_service_1 = require("./tour-calendar.service");
let TourCalendarModule = class TourCalendarModule {
};
exports.TourCalendarModule = TourCalendarModule;
exports.TourCalendarModule = TourCalendarModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_calendar_entity_1.TourCalendar.name,
                    useFactory: tour_calendar_entity_1.TourCalendarSchemaFactory,
                    inject: [],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([]),
                    ],
                },
            ]),
        ],
        controllers: [],
        providers: [
            tour_calendar_service_1.TourCalendarService,
            { provide: 'TourCalendarRepositoryInterface', useClass: tour_calendar_repository_1.TourCalendarRepository },
        ],
        exports: [tour_calendar_service_1.TourCalendarService]
    })
], TourCalendarModule);
//# sourceMappingURL=tour-calendar.module.js.map