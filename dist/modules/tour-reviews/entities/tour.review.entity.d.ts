/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
/// <reference types="mongoose/types/inferrawdoctype" />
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
