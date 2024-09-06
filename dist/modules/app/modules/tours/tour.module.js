"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppTourModule = void 0;
const tour_repository_1 = require("../../../shared/repositories/tour.repository");
const tour_price_module_1 = require("../../../tour-prices/tour-price.module");
const tour_schedule_module_1 = require("../../../tour-schedule/tour-schedule.module");
const tour_entity_1 = require("../../../shared/entities/tour.entity");
const tours_module_1 = require("../../../tours/tours.module");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const tours_review_module_1 = require("../../../tour-reviews/tours-review.module");
const weather_module_1 = require("../../../weathers/weather.module");
const axios_1 = require("@nestjs/axios");
const curency_module_1 = require("../../../curency/curency.module");
const lang_module_1 = require("../../../langs/lang.module");
const tour_service_module_1 = require("../../../tour-service/tour-service.module");
const bookmark_module_1 = require("../../../bookmark/bookmark.module");
const tour_service_1 = require("./tour.service");
const tour_controller_1 = require("./tour.controller");
const travel_type_entity_1 = require("../../../travel-type/entities/travel.type.entity");
const travel_type_repository_1 = require("../../../shared/repositories/travel-type.repository");
const google_map_module_1 = require("../../../google-map/google-map.module");
const gift_entity_1 = require("../../../shared/entities/gift.entity");
const recently_viewed_entity_1 = require("../../../shared/entities/recently-viewed.entity");
const gift_repository_1 = require("./repositories/gift.repository");
const recentl_viewed_repository_1 = require("./repositories/recentl-viewed.repository");
const history_search_entity_1 = require("../../../shared/entities/history-search.entity");
const history_search_repository_1 = require("./repositories/history-search.repository");
const order_module_1 = require("../orders/order.module");
const tripadvisor_module_1 = require("../../../tripadvisor/tripadvisor.module");
const location_module_1 = require("../locations/location.module");
const auth_module_1 = require("../../../auth/auth.module");
const tour_content_entity_1 = require("../../../shared/entities/tour-content.entity");
let AppTourModule = class AppTourModule {
};
exports.AppTourModule = AppTourModule;
exports.AppTourModule = AppTourModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_entity_1.Tour.name,
                    useFactory: tour_entity_1.TourSchemaFactory,
                },
                {
                    name: travel_type_entity_1.TravelType.name,
                    useFactory: travel_type_entity_1.TravelTypeSchemaFactory,
                },
                {
                    name: gift_entity_1.Gift.name,
                    useFactory: gift_entity_1.GiftSchemaFactory,
                },
                {
                    name: recently_viewed_entity_1.RecentlViewed.name,
                    useFactory: recently_viewed_entity_1.RecentlViewedSchemaFactory,
                },
                {
                    name: history_search_entity_1.HistorySearch.name,
                    useFactory: history_search_entity_1.HistorySearchSchemaFactory,
                },
                {
                    name: tour_content_entity_1.TourContent.name,
                    useFactory: tour_content_entity_1.TourContentSchemaFactory,
                }
            ]),
            axios_1.HttpModule,
            tours_module_1.ToursModule,
            tour_service_module_1.TourServiceModule,
            tour_schedule_module_1.TourScheduleModule,
            tour_price_module_1.TourPriceModule,
            tours_review_module_1.TourReviewModule,
            weather_module_1.TourWeatherModule,
            curency_module_1.CurencyModule,
            lang_module_1.LangModule,
            bookmark_module_1.BookmarkModule,
            google_map_module_1.GoogleMapModule,
            order_module_1.AppOrderModule,
            tripadvisor_module_1.TripadvisorModule,
            location_module_1.AppLocationModule,
            auth_module_1.AuthModule,
        ],
        controllers: [tour_controller_1.AppTourController],
        providers: [
            tour_service_1.AppTourService,
            { provide: 'ToursRepositoryInterface', useClass: tour_repository_1.TourRepository },
            { provide: 'TravelTypeRepositoryInterface', useClass: travel_type_repository_1.TravelTypeRepository },
            { provide: 'GiftRepositoryInterface', useClass: gift_repository_1.GiftRepository },
            { provide: 'RecentlViewedRepositoryInterface', useClass: recentl_viewed_repository_1.RecentlViewedRepository },
            { provide: 'HistorySearchRepositoryInterface', useClass: history_search_repository_1.HistorySearchRepository },
        ],
        exports: [tour_service_1.AppTourService]
    })
], AppTourModule);
//# sourceMappingURL=tour.module.js.map