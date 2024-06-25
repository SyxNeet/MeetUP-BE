import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TourTypeRepositoryInterface } from '@modules/tour-type/interfaces/tour-type.interface';
import { TourTypeDocument } from '@modules/tour-type/entities/tour.type.entity';
export declare class TourTypeRepository extends BaseRepositoryAbstract<TourTypeDocument> implements TourTypeRepositoryInterface {
    private readonly tour_type_model;
    constructor(tour_type_model: Model<TourTypeDocument>);
}
