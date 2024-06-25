import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TourHighlightDocument } from '@modules/tour-higlights/entities/tour.highlight.entity';
import { TourHighlightRepositoryInterface } from '@modules/tour-higlights/interfaces/tour-highlight.interface';
export declare class TourHighlightRepository extends BaseRepositoryAbstract<TourHighlightDocument> implements TourHighlightRepositoryInterface {
    private readonly tour_schedule_model;
    constructor(tour_schedule_model: Model<TourHighlightDocument>);
}
