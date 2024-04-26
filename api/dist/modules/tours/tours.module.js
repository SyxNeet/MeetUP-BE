"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToursModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tours_service_1 = require("./tours.service");
const tour_price_schema_1 = require("./entities/tour.price.schema");
const tour_highlight_schema_1 = require("./entities/tour.highlight.schema");
const tour_content_schema_1 = require("./entities/tour.content.schema");
const tour_schedule_schema_1 = require("./entities/tour.schedule.schema");
const tour_type_entity_1 = require("../tour-type/entities/tour.type.entity");
const tours_controller_1 = require("./tours.controller");
const tour_entity_1 = require("./entities/tour.entity");
const tour_repository_1 = require("../../repositories/tour.repository");
let ToursModule = class ToursModule {
};
exports.ToursModule = ToursModule;
exports.ToursModule = ToursModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_entity_1.Tour.name,
                    useFactory: tour_entity_1.TourSchemaFactory,
                    inject: [
                        (0, mongoose_1.getModelToken)(tour_price_schema_1.TourPrice.name),
                        (0, mongoose_1.getModelToken)(tour_highlight_schema_1.TourHighlight.name),
                        (0, mongoose_1.getModelToken)(tour_content_schema_1.TourContent.name),
                        (0, mongoose_1.getModelToken)(tour_schedule_schema_1.TourSchedule.name),
                        (0, mongoose_1.getModelToken)(tour_type_entity_1.TourType.name),
                    ],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([
                            { name: tour_price_schema_1.TourPrice.name, schema: tour_price_schema_1.TourPriceSchema },
                            { name: tour_highlight_schema_1.TourHighlight.name, schema: tour_highlight_schema_1.TourHighlightSchema },
                            { name: tour_content_schema_1.TourContent.name, schema: tour_content_schema_1.TourContentSchema },
                            { name: tour_schedule_schema_1.TourSchedule.name, schema: tour_schedule_schema_1.TourScheduleSchema },
                            { name: tour_type_entity_1.TourType.name, schema: tour_type_entity_1.TourTypeSchema },
                        ]),
                    ],
                },
            ]),
        ],
        controllers: [tours_controller_1.ToursController],
        providers: [
            tours_service_1.ToursService,
            { provide: 'ToursRepositoryInterface', useClass: tour_repository_1.TourRepository },
        ],
        exports: [tours_service_1.ToursService]
    })
], ToursModule);
//# sourceMappingURL=tours.module.js.map