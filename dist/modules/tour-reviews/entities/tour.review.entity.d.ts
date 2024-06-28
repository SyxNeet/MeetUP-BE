import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
export type TourReviewDocument = HydratedDocument<TourReview>;
export declare class TourReview extends BaseEntity {
    tourId: IdMongodb;
    userId: IdMongodb;
    name: string;
    description: string;
    rate: number;
    tour_guide: number;
    food: number;
    accommodation: number;
    activities: number;
}
export declare const TourReviewSchema: mongoose.Schema<TourReview, mongoose.Model<TourReview, any, any, any, mongoose.Document<unknown, any, TourReview> & TourReview & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourReview, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourReview>> & mongoose.FlatRecord<TourReview> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TourReviewSchemaFactory: () => mongoose.Schema<TourReview, mongoose.Model<TourReview, any, any, any, mongoose.Document<unknown, any, TourReview> & TourReview & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourReview, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourReview>> & mongoose.FlatRecord<TourReview> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
