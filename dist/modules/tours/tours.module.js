"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToursModule = void 0;
const lang_entity_1 = require("../langs/entities/lang.entity");
const images_schema_1 = require("../shared/entities/images.schema");
const tour_repository_1 = require("../shared/repositories/tour.repository");
const tour_content_module_1 = require("../tour-content/tour.content.module");
const tour_price_module_1 = require("../tour-prices/tour-price.module");
const tour_schedule_module_1 = require("../tour-schedule/tour-schedule.module");
const tour_service_module_1 = require("../tour-service/tour-service.module");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tour_highlight_entity_1 = require("../tour-higlights/entities/tour.highlight.entity");
const tour_type_entity_1 = require("../tour-type/entities/tour.type.entity");
const tour_entity_1 = require("../shared/entities/tour.entity");
const tours_controller_1 = require("./tours.controller");
const tours_service_1 = require("./tours.service");
const rabbitmq_module_1 = require("../rabbitmq/rabbitmq.module");
const tour_content_entity_1 = require("../shared/entities/tour-content.entity");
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
                        (0, mongoose_1.getModelToken)(tour_highlight_entity_1.TourHighlight.name),
                        (0, mongoose_1.getModelToken)(tour_content_entity_1.TourContent.name),
                        (0, mongoose_1.getModelToken)(tour_type_entity_1.TourType.name),
                        (0, mongoose_1.getModelToken)(lang_entity_1.Lang.name),
                        (0, mongoose_1.getModelToken)(images_schema_1.Image.name),
                    ],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([
                            { name: tour_highlight_entity_1.TourHighlight.name, schema: tour_highlight_entity_1.TourHighlightSchema },
                            { name: tour_content_entity_1.TourContent.name, schema: tour_content_entity_1.TourContentSchema },
                            { name: tour_type_entity_1.TourType.name, schema: tour_type_entity_1.TourTypeSchema },
                            { name: lang_entity_1.Lang.name, schema: lang_entity_1.LangSchema },
                            { name: images_schema_1.Image.name, schema: images_schema_1.ImageSchema },
                        ]),
                    ],
                },
                {
                    name: lang_entity_1.Lang.name,
                    useFactory: lang_entity_1.LangSchemaFactory,
                },
                {
                    name: tour_content_entity_1.TourContent.name,
                    useFactory: tour_content_entity_1.TourContentSchemaFactory,
                }
            ]),
            tour_content_module_1.TourContentModule,
            tour_schedule_module_1.TourScheduleModule,
            tour_price_module_1.TourPriceModule,
            tour_service_module_1.TourServiceModule,
            rabbitmq_module_1.RabbitMqModule,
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