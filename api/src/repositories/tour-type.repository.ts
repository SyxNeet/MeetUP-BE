import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TourTypeRepositoryInterface } from '@modules/tour-type/interfaces/tour-type.interface';
import { TourType, TourTypeDocument } from '@modules/tour-type/entities/tour.type.entity';

@Injectable()
export class TourTypeRepository
    extends BaseRepositoryAbstract<TourTypeDocument>
    implements TourTypeRepositoryInterface {
    constructor(
        @InjectModel(TourType.name)
        private readonly tour_type_model: Model<TourTypeDocument>,
    ) {
        super(tour_type_model);
    }

}
