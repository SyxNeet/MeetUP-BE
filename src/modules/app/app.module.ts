import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourScheduleModule } from '@modules/tour-schedule/tour-schedule.module';
import { Tour, TourSchemaFactory } from '@modules/tours/entities/tour.entity';
import { ToursModule } from '@modules/tours/tours.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TourReviewModule } from '@modules/tour-reviews/tours-review.module';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { HttpModule } from '@nestjs/axios';
import { CurencyModule } from '@modules/curency/curency.module';
import { LangModule } from '@modules/langs/lang.module';
import { TourServiceModule } from '@modules/tour-service/tour-service.module';
import { OrderModule } from '@modules/orders/order.module';
import { BookmarkModule } from '@modules/bookmark/bookmark.module';
import { LocationRepository } from '@modules/locations/repositories/location.repository';
import { LocationModule } from '@modules/locations/location.module';
import { Location, LocationSchema, LocationSchemaFactory } from '@modules/shared/entities/location.entity';
import { SpecialModule } from '@modules/specials/special.module';
import { AppLocationModule } from './modules/locations/location.module';
import { AppSpecialModule } from './modules/specials/special.module';
import { AppTourModule } from './modules/tours/tour.module';
import { AppGiftModule } from './modules/gifts/gift.module';
import { Gift, GiftSchemaFactory } from '@modules/shared/entities/gift.entity';
import { GiftRepository } from '@modules/shared/repositories/gift.repository';
import { AppWifiModule } from './modules/wifis/wifi.module';
import { CommissionService } from '@modules/commission/commission.service';
import { CommisisonSchemaFactory, Commission } from '@modules/commission/entities/commission.entity';
import { Order, OrderSchema, OrderSchemaFactory } from '@modules/orders/entities/order.entity';
import { AppUserModule } from './modules/users/user.module';
import { AppNoticationModule } from './modules/notications/notication.module';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
            },
            {
                name: Gift.name,
                useFactory: GiftSchemaFactory,
            },
            {
                name: Commission.name,
                useFactory: CommisisonSchemaFactory,
            },
            {
                name: Order.name,
                useFactory: OrderSchemaFactory,
            },
        ]),
        HttpModule,
        ToursModule,
        LocationModule,
        TourServiceModule,
        TourScheduleModule,
        TourPriceModule,
        TourReviewModule,
        TourWeatherModule,
        CurencyModule,
        LangModule,
        OrderModule,
        BookmarkModule,
        SpecialModule,
        AppLocationModule,
        AppSpecialModule,
        AppTourModule,
        AppGiftModule,
        AppWifiModule,
        AppUserModule,
        AppNoticationModule,
    ],
    controllers: [AppController],
    providers: [
        AppService,
        CommissionService,
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
        { provide: 'GiftRepositoryInterface', useClass: GiftRepository },
    ],
    exports: [AppService]
})
export class AppClientModule { }
