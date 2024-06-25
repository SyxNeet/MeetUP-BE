import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourScheduleModule } from '@modules/tour-schedule/tour-schedule.module';
import { Tour, TourSchemaFactory } from '@modules/tours/entities/tour.entity';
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

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
            },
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
    ],
    controllers: [AppTourController],
    providers: [
        AppTourService,
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
    ],
    exports: [AppTourService]
})
export class AppTourModule { }
