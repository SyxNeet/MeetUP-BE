import { TourPriceDocument } from '@modules/tour-prices/entities/tour.price.entity';
import { TourPriceRepositoryInterface } from '@modules/tour-prices/interfaces/tour-price.interface';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class TourPriceRepository extends BaseRepositoryAbstract<TourPriceDocument> implements TourPriceRepositoryInterface {
    private readonly tour_schedule_model;
    constructor(tour_schedule_model: Model<TourPriceDocument>);
}
