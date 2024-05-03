import { TourPrice, TourPriceDocument } from '@modules/tour-prices/entities/tour.price.entity';
import { TourPriceRepositoryInterface } from '@modules/tour-prices/interfaces/tour-price.interface';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';

@Injectable()
export class TourPriceRepository
    extends BaseRepositoryAbstract<TourPriceDocument>
    implements TourPriceRepositoryInterface {
    constructor(
        @InjectModel(TourPrice.name)
        private readonly tour_schedule_model: Model<TourPriceDocument>,
    ) {
        super(tour_schedule_model);
    }

}
