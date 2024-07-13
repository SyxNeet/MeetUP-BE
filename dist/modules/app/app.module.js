"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppClientModule = void 0;
const tour_repository_1 = require("../shared/repositories/tour.repository");
const tour_price_module_1 = require("../tour-prices/tour-price.module");
const tour_schedule_module_1 = require("../tour-schedule/tour-schedule.module");
const tour_entity_1 = require("../tours/entities/tour.entity");
const tours_module_1 = require("../tours/tours.module");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const tours_review_module_1 = require("../tour-reviews/tours-review.module");
const weather_module_1 = require("../weathers/weather.module");
const axios_1 = require("@nestjs/axios");
const curency_module_1 = require("../curency/curency.module");
const lang_module_1 = require("../langs/lang.module");
const tour_service_module_1 = require("../tour-service/tour-service.module");
const order_module_1 = require("../orders/order.module");
const bookmark_module_1 = require("../bookmark/bookmark.module");
const location_module_1 = require("../locations/location.module");
const special_module_1 = require("../specials/special.module");
const location_module_2 = require("./modules/locations/location.module");
const special_module_2 = require("./modules/specials/special.module");
const tour_module_1 = require("./modules/tours/tour.module");
const gift_module_1 = require("./modules/gifts/gift.module");
const gift_entity_1 = require("../shared/entities/gift.entity");
const gift_repository_1 = require("../shared/repositories/gift.repository");
const wifi_module_1 = require("./modules/wifis/wifi.module");
const commission_service_1 = require("../commission/commission.service");
const commission_entity_1 = require("../commission/entities/commission.entity");
const order_entity_1 = require("../orders/entities/order.entity");
const user_module_1 = require("./modules/users/user.module");
const notication_module_1 = require("./modules/notications/notication.module");
let AppClientModule = class AppClientModule {
};
exports.AppClientModule = AppClientModule;
exports.AppClientModule = AppClientModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: tour_entity_1.Tour.name,
                    useFactory: tour_entity_1.TourSchemaFactory,
                },
                {
                    name: gift_entity_1.Gift.name,
                    useFactory: gift_entity_1.GiftSchemaFactory,
                },
                {
                    name: commission_entity_1.Commission.name,
                    useFactory: commission_entity_1.CommisisonSchemaFactory,
                },
                {
                    name: order_entity_1.Order.name,
                    useFactory: order_entity_1.OrderSchemaFactory,
                },
            ]),
            axios_1.HttpModule,
            tours_module_1.ToursModule,
            location_module_1.LocationModule,
            tour_service_module_1.TourServiceModule,
            tour_schedule_module_1.TourScheduleModule,
            tour_price_module_1.TourPriceModule,
            tours_review_module_1.TourReviewModule,
            weather_module_1.TourWeatherModule,
            curency_module_1.CurencyModule,
            lang_module_1.LangModule,
            order_module_1.OrderModule,
            bookmark_module_1.BookmarkModule,
            special_module_1.SpecialModule,
            location_module_2.AppLocationModule,
            special_module_2.AppSpecialModule,
            tour_module_1.AppTourModule,
            gift_module_1.AppGiftModule,
            wifi_module_1.AppWifiModule,
            user_module_1.AppUserModule,
            notication_module_1.AppNoticationModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            commission_service_1.CommissionService,
            { provide: 'ToursRepositoryInterface', useClass: tour_repository_1.TourRepository },
            { provide: 'GiftRepositoryInterface', useClass: gift_repository_1.GiftRepository },
        ],
        exports: [app_service_1.AppService]
    })
], AppClientModule);
//# sourceMappingURL=app.module.js.map