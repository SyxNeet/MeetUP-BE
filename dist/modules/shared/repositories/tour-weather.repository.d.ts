import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TourWeatherDocument } from '@modules/weathers/entities/weather.entity';
import { TourWeatherRepositoryInterface } from '@modules/weathers/interfaces/tour-weather.interface';
export declare class TourWeatherRepository extends BaseRepositoryAbstract<TourWeatherDocument> implements TourWeatherRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<TourWeatherDocument>);
}
