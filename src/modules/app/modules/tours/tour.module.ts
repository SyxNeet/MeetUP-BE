import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourScheduleModule } from '@modules/tour-schedule/tour-schedule.module';
import { Tour, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { ToursModule } from '@modules/tours/tours.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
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
import { AppTourService } from './tour.service';
import { AppTourController } from './tour.controller';
import { TravelTypeModule } from '@modules/travel-type/travel-type.module';
import { TravelType, TravelTypeSchemaFactory } from '@modules/travel-type/entities/travel.type.entity';
import { TravelTypeRepository } from '@modules/shared/repositories/travel-type.repository';
import { GoogleMapModule } from '@modules/google-map/google-map.module';
import { Gift, GiftSchemaFactory } from '@modules/shared/entities/gift.entity';
import { RecentlViewed, RecentlViewedSchemaFactory } from '@modules/shared/entities/recently-viewed.entity';
import { GiftRepository } from './repositories/gift.repository';
import { RecentlViewedRepository } from './repositories/recentl-viewed.repository';
import { HistorySearch, HistorySearchSchemaFactory } from '@modules/shared/entities/history-search.entity';
import { HistorySearchRepository } from './repositories/history-search.repository';
import { AppOrderModule } from '../orders/order.module';
import { TripadvisorModule } from '@modules/tripadvisor/tripadvisor.module';
import { AppLocationModule } from '../locations/location.module';
import { AuthModule } from '@modules/auth/auth.module';
import { TourContent, TourContentSchemaFactory } from '@modules/shared/entities/tour-content.entity';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
            },
            {
                name: TravelType.name,
                useFactory: TravelTypeSchemaFactory,
            },
            {
                name: Gift.name,
                useFactory: GiftSchemaFactory,
            },
            {
                name: RecentlViewed.name,
                useFactory: RecentlViewedSchemaFactory,
            },
            {
                name: HistorySearch.name,
                useFactory: HistorySearchSchemaFactory,
            },
            {
                name: TourContent.name,
                useFactory: TourContentSchemaFactory,
            }
        ]),
        HttpModule,
        ToursModule,
        TourServiceModule,
        TourScheduleModule,
        TourPriceModule,
        TourReviewModule,
        TourWeatherModule,
        CurencyModule,
        LangModule,
        BookmarkModule,
        GoogleMapModule,
        AppOrderModule,
        TripadvisorModule,
        AppLocationModule,
        AuthModule,
    ],
    controllers: [AppTourController],
    providers: [
        AppTourService,
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
        { provide: 'TravelTypeRepositoryInterface', useClass: TravelTypeRepository },
        { provide: 'GiftRepositoryInterface', useClass: GiftRepository },
        { provide: 'RecentlViewedRepositoryInterface', useClass: RecentlViewedRepository },
        { provide: 'HistorySearchRepositoryInterface', useClass: HistorySearchRepository },
    ],
    exports: [AppTourService]
})
export class AppTourModule { }
