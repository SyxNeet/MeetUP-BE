"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CMSModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const gift_module_1 = require("./modules/gift/gift.module");
const wifi_module_1 = require("./modules/wifi/wifi.module");
const email_template_module_1 = require("./modules/email-template/email-template.module");
const category_module_1 = require("../categories/category.module");
const notication_template_module_1 = require("../notication-template/notication-template.module");
const notication_module_1 = require("../notication/notication.module");
const tripadvisor_module_1 = require("../tripadvisor/tripadvisor.module");
const order_module_1 = require("../orders/order.module");
const bookmark_module_1 = require("../bookmark/bookmark.module");
const location_module_1 = require("../locations/location.module");
const special_module_1 = require("../specials/special.module");
const new_module_1 = require("../news/new.module");
const vendor_module_1 = require("../vendor/vendor.module");
const lang_module_1 = require("../langs/lang.module");
const google_map_module_1 = require("../google-map/google-map.module");
const files_module_1 = require("../files/files.module");
const firebase_module_1 = require("../firebase/firebase.module");
const curency_module_1 = require("../curency/curency.module");
const tours_module_1 = require("../tours/tours.module");
const tours_type_module_1 = require("../tour-type/tours-type.module");
const weather_module_1 = require("../weathers/weather.module");
const tours_review_module_1 = require("../tour-reviews/tours-review.module");
const tour_calendar_module_1 = require("../tour-calendar/tour-calendar.module");
const tour_service_module_1 = require("../tour-service/tour-service.module");
const travel_type_module_1 = require("../travel-type/travel-type.module");
const casl_module_1 = require("../../casl/casl.module");
const auth_module_1 = require("../auth/auth.module");
const users_module_1 = require("../users/users.module");
const user_roles_module_1 = require("../user-roles/user-roles.module");
let CMSModule = class CMSModule {
};
exports.CMSModule = CMSModule;
exports.CMSModule = CMSModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            gift_module_1.GiftModule,
            wifi_module_1.WifiModule,
            email_template_module_1.EmailTemplateModule,
            category_module_1.CategoryModule,
            notication_template_module_1.NoticationTemplateModule,
            notication_module_1.NoticationModule,
            tripadvisor_module_1.TripadvisorModule,
            order_module_1.OrderModule,
            bookmark_module_1.BookmarkModule,
            location_module_1.LocationModule,
            special_module_1.SpecialModule,
            new_module_1.NewModule,
            vendor_module_1.VendorModule,
            lang_module_1.LangModule,
            google_map_module_1.GoogleMapModule,
            files_module_1.FileModule,
            curency_module_1.CurencyModule,
            firebase_module_1.FirebaseTokenModule,
            tours_module_1.ToursModule,
            tours_type_module_1.TourTypeModule,
            tours_review_module_1.TourReviewModule,
            weather_module_1.TourWeatherModule,
            tour_service_module_1.TourServiceModule,
            tour_calendar_module_1.TourCalendarModule,
            travel_type_module_1.TravelTypeModule,
            casl_module_1.CaslModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            user_roles_module_1.UserRolesModule,
        ],
        controllers: [],
        providers: [],
        exports: []
    })
], CMSModule);
//# sourceMappingURL=cms.module.js.map