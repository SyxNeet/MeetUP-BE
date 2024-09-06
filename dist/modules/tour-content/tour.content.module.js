"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourContentModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tour_content_service_1 = require("./tour.content.service");
const tour_content_repository_1 = require("../shared/repositories/tour-content.repository");
const tour_content_entity_1 = require("../shared/entities/tour-content.entity");
let TourContentModule = class TourContentModule {
};
exports.TourContentModule = TourContentModule;
exports.TourContentModule = TourContentModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_content_entity_1.TourContent.name,
                    useFactory: tour_content_entity_1.TourContentSchemaFactory,
                    inject: [],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([]),
                    ],
                },
            ]),
        ],
        controllers: [],
        providers: [
            tour_content_service_1.TourContentService,
            { provide: 'TourContentRepositoryInterface', useClass: tour_content_repository_1.TourContentRepository },
        ],
        exports: [tour_content_service_1.TourContentService]
    })
], TourContentModule);
//# sourceMappingURL=tour.content.module.js.map