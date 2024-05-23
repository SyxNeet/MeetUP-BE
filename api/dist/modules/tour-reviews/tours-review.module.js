"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourReviewModule = void 0;
const tour_review_repository_1 = require("../shared/repositories/tour-review.repository");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tour_review_entity_1 = require("./entities/tour.review.entity");
const tours_review_service_1 = require("./tours-review.service");
const tours_review_controller_1 = require("./tours-review.controller");
let TourReviewModule = class TourReviewModule {
};
exports.TourReviewModule = TourReviewModule;
exports.TourReviewModule = TourReviewModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_review_entity_1.TourReview.name,
                    useFactory: tour_review_entity_1.TourReviewSchemaFactory,
                },
            ]),
        ],
        controllers: [tours_review_controller_1.ToursReviewController],
        providers: [
            tours_review_service_1.ToursReviewService,
            { provide: 'TourReviewRepositoryInterface', useClass: tour_review_repository_1.TourReviewRepository },
        ],
        exports: [tours_review_service_1.ToursReviewService]
    })
], TourReviewModule);
//# sourceMappingURL=tours-review.module.js.map