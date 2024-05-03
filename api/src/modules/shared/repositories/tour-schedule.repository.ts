import { TourSchedule, TourScheduleDocument } from '@modules/tour-schedule/entities/tour.schedule.entity';
import { TourScheduleRepositoryInterface } from '@modules/tour-schedule/interfaces/tour-schedule.interface';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';

@Injectable()
export class TourScheduleRepository
    extends BaseRepositoryAbstract<TourScheduleDocument>
    implements TourScheduleRepositoryInterface {
    constructor(
        @InjectModel(TourSchedule.name)
        private readonly tour_schedule_model: Model<TourScheduleDocument>,
    ) {
        super(tour_schedule_model);
    }

}
