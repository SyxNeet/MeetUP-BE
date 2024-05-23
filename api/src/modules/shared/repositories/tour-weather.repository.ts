import { TourReview, TourReviewDocument } from '@modules/tour-reviews/entities/tour.review.entity';
import { TourReviewRepositoryInterface } from '@modules/tour-reviews/interfaces/tour-review.interface';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TourWeather, TourWeatherDocument } from '@modules/weathers/entities/weather.entity';
import { TourWeatherRepositoryInterface } from '@modules/weathers/interfaces/tour-weather.interface';

@Injectable()
export class TourWeatherRepository
    extends BaseRepositoryAbstract<TourWeatherDocument>
    implements TourWeatherRepositoryInterface {
    constructor(
        @InjectModel(TourWeather.name)
        private readonly main_model: Model<TourWeatherDocument>,
    ) {
        super(main_model);
    }

}
