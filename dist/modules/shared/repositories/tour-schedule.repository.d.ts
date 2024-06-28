import { TourScheduleDocument } from '@modules/tour-schedule/entities/tour.schedule.entity';
import { TourScheduleRepositoryInterface } from '@modules/tour-schedule/interfaces/tour-schedule.interface';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class TourScheduleRepository extends BaseRepositoryAbstract<TourScheduleDocument> implements TourScheduleRepositoryInterface {
    private readonly tour_schedule_model;
    constructor(tour_schedule_model: Model<TourScheduleDocument>);
}
