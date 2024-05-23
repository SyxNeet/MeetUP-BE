import { TourReviewRepository } from '@modules/shared/repositories/tour-review.repository';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourWeather, TourWeatherSchemaFactory } from './entities/weather.entity';
import { ToursWeatherService } from './weather.service';
import { TourWeatherRepository } from '@modules/shared/repositories/tour-weather.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourWeather.name,
                useFactory: TourWeatherSchemaFactory,
            },
        ]),
    ],
    controllers: [],
    providers: [
        ToursWeatherService,
        { provide: 'TourWeatherRepositoryInterface', useClass: TourWeatherRepository },

    ],
    exports: [ToursWeatherService]
})
export class TourWeatherModule { }
