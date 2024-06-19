import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourScheduleModule } from '@modules/tour-schedule/tour-schedule.module';
import { Tour, TourSchemaFactory } from '@modules/tours/entities/tour.entity';
import { ToursModule } from '@modules/tours/tours.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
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

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
                inject: [
                    // getModelToken(TourHighlight.name),
                    // getModelToken(TourContent.name),
                    // getModelToken(TourType.name),
                    // getModelToken(Lang.name),
                    // getModelToken(Image.name),
                ],
                imports: [
                    MongooseModule.forFeature([
                        // { name: TourHighlight.name, schema: TourHighlightSchema },
                        // { name: TourContent.name, schema: TourContentSchema },
                        // { name: TourType.name, schema: TourTypeSchema },
                        // { name: Lang.name, schema: LangSchema },
                        // { name: Image.name, schema: ImageSchema },
                    ]),
                ],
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
        OrderModule,
        BookmarkModule,
    ],
    controllers: [AppController],
    providers: [
        AppService,
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
    ],
    exports: [AppService]
})
export class AppClientModule { }
