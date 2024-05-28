import { TourCalendar, TourCalendarDocument } from '@modules/tour-calendar/entities/tour-calendar.entity';
import { TourCalendarRepositoryInterface } from '@modules/tour-calendar/interfaces/tour-calendar.interface';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';

@Injectable()
export class TourCalendarRepository
    extends BaseRepositoryAbstract<TourCalendarDocument>
    implements TourCalendarRepositoryInterface {
    constructor(
        @InjectModel(TourCalendar.name)
        private readonly main_model: Model<TourCalendarDocument>,
    ) {
        super(main_model);
    }

}
