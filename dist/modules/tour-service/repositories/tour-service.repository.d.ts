import { Model } from 'mongoose';
import { TourServiceDocument } from '../entities/tour.service.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { TourServiceRepositoryInterface } from '../interfaces/tour-service.interface';
export declare class TourServiceRepository extends BaseRepositoryAbstract<TourServiceDocument> implements TourServiceRepositoryInterface {
    private readonly tour_schedule_model;
    constructor(tour_schedule_model: Model<TourServiceDocument>);
}
