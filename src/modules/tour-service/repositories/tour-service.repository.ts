import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TourService, TourServiceDocument } from '../entities/tour.service.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { TourServiceRepositoryInterface } from '../interfaces/tour-service.interface';

@Injectable()
export class TourServiceRepository
    extends BaseRepositoryAbstract<TourServiceDocument>
    implements TourServiceRepositoryInterface {
    constructor(
        @InjectModel(TourService.name)
        private readonly tour_schedule_model: Model<TourServiceDocument>,
    ) {
        super(tour_schedule_model);
    }

}
