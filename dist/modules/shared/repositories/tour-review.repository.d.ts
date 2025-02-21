import { TourReviewDocument } from '@modules/tour-reviews/entities/tour.review.entity';
import { TourReviewRepositoryInterface } from '@modules/tour-reviews/interfaces/tour-review.interface';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class TourReviewRepository extends BaseRepositoryAbstract<TourReviewDocument> implements TourReviewRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<TourReviewDocument>);
}
