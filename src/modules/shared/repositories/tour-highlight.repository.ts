import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TourHighlight, TourHighlightDocument } from '@modules/tour-higlights/entities/tour.highlight.entity';
import { TourHighlightRepositoryInterface } from '@modules/tour-higlights/interfaces/tour-highlight.interface';

@Injectable()
export class TourHighlightRepository
    extends BaseRepositoryAbstract<TourHighlightDocument>
    implements TourHighlightRepositoryInterface {
    constructor(
        @InjectModel(TourHighlight.name)
        private readonly tour_schedule_model: Model<TourHighlightDocument>,
    ) {
        super(tour_schedule_model);
    }

}
