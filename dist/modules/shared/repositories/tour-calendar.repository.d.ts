import { TourCalendarDocument } from '@modules/tour-calendar/entities/tour-calendar.entity';
import { TourCalendarRepositoryInterface } from '@modules/tour-calendar/interfaces/tour-calendar.interface';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class TourCalendarRepository extends BaseRepositoryAbstract<TourCalendarDocument> implements TourCalendarRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<TourCalendarDocument>);
}
