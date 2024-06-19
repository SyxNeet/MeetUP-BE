import { TourReviewRepository } from '@modules/shared/repositories/tour-review.repository';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourWeather, TourWeatherSchemaFactory } from './entities/weather.entity';
import { ToursWeatherService } from './weather.service';
import { TourWeatherRepository } from '@modules/shared/repositories/tour-weather.repository';
import { ToursModule } from '@modules/tours/tours.module';
import { HttpModule } from '@nestjs/axios';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourWeather.name,
                useFactory: TourWeatherSchemaFactory,
            },
        ]),
		ToursModule,
        HttpModule,
    ],
    controllers: [],
    providers: [
        ToursWeatherService,
        { provide: 'TourWeatherRepositoryInterface', useClass: TourWeatherRepository },

    ],
    exports: [ToursWeatherService]
})
export class TourWeatherModule { }
