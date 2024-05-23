import { TourReview, TourReviewDocument } from '@modules/tour-reviews/entities/tour.review.entity';
import { TourReviewRepositoryInterface } from '@modules/tour-reviews/interfaces/tour-review.interface';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';

@Injectable()
export class TourReviewRepository
    extends BaseRepositoryAbstract<TourReviewDocument>
    implements TourReviewRepositoryInterface {
    constructor(
        @InjectModel(TourReview.name)
        private readonly main_model: Model<TourReviewDocument>,
    ) {
        super(main_model);
    }

}
