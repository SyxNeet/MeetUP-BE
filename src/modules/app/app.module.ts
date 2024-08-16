import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourScheduleModule } from '@modules/tour-schedule/tour-schedule.module';
import { Tour, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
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
import { AppUserModule } from './modules/users/user.module';
import { AppNoticationModule } from './modules/notications/notication.module';
import { Order, OrderSchemaFactory } from '@modules/shared/entities/order.entity';
import { AppOrderModule } from './modules/orders/order.module';
import { AppWalletModule } from './modules/wallets/wallet.module';
import { AppTransactionModule } from './modules/transactions/transaction.module';
import { SettingModule } from '@modules/setting/setting.module';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([]),
        HttpModule,
        CurencyModule,
        LangModule,
        BookmarkModule,

        // ToursModule,
        // LocationModule,
        // TourServiceModule,
        // TourScheduleModule,
        // TourPriceModule,
        // TourReviewModule,
        // TourWeatherModule,

        // OrderModule,
        // SpecialModule,
        AppLocationModule,
        AppSpecialModule,
        AppTourModule,
        AppGiftModule,
        AppWifiModule,
        AppUserModule,
        AppNoticationModule,
        AppOrderModule,
        AppWalletModule,
        AppTransactionModule,
        SettingModule,
    ],
    controllers: [AppController],
    providers: [
        AppService,
    ],
    exports: [AppService]
})
export class AppClientModule { }
