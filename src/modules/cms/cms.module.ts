import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GiftModule } from './modules/gift/gift.module';
import { WifiModule } from './modules/wifi/wifi.module';
import { EmailTemplateModule } from './modules/email-template/email-template.module';
import { CategoryModule } from '@modules/categories/category.module';
import { NoticationTemplateModule } from '@modules/notication-template/notication-template.module';
import { NoticationModule } from '@modules/notication/notication.module';
import { TripadvisorModule } from '@modules/tripadvisor/tripadvisor.module';
import { OrderModule } from '@modules/orders/order.module';
import { BookmarkModule } from '@modules/bookmark/bookmark.module';
import { LocationModule } from '@modules/locations/location.module';
import { SpecialModule } from '@modules/specials/special.module';
import { NewModule } from '@modules/news/new.module';
import { VendorModule } from '@modules/vendor/vendor.module';
import { LangModule } from '@modules/langs/lang.module';
import { GoogleMapModule } from '@modules/google-map/google-map.module';
import { FileModule } from '@modules/files/files.module';
import { FirebaseTokenModule } from '@modules/firebase/firebase.module';
import { CurencyModule } from '@modules/curency/curency.module';
import { ToursModule } from '@modules/tours/tours.module';
import { TourTypeModule } from '@modules/tour-type/tours-type.module';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { TourReviewModule } from '@modules/tour-reviews/tours-review.module';
import { TourCalendarModule } from '@modules/tour-calendar/tour-calendar.module';
import { TourServiceModule } from '@modules/tour-service/tour-service.module';
import { TravelTypeModule } from '@modules/travel-type/travel-type.module';
import { CaslModule } from '@Acl/casl.module';
import { AuthModule } from '@modules/auth/auth.module';
import { UsersModule } from '@modules/users/users.module';
import { UserRolesModule } from '@modules/user-roles/user-roles.module';

@Module({
    imports: [
        ConfigModule,
        GiftModule,
        WifiModule,
        EmailTemplateModule,
        CategoryModule,
        NoticationTemplateModule,
        NoticationModule,
        TripadvisorModule,
        OrderModule,
        BookmarkModule,
        LocationModule,
        SpecialModule,
        NewModule,
        VendorModule,
        LangModule,
        GoogleMapModule,
        FileModule,
        CurencyModule,
        FirebaseTokenModule,
        // Tour
        ToursModule,
        TourTypeModule,
        TourReviewModule,
        TourWeatherModule,
        TourServiceModule,
        TourCalendarModule,
        TravelTypeModule,
        // Modules
        CaslModule,
        AuthModule,
        UsersModule,
        UserRolesModule,

    ],
    controllers: [],
    providers: [
    ],
    exports: []
})
export class CMSModule { }
