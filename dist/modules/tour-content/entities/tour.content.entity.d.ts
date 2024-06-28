import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
export type TourContentDocument = HydratedDocument<TourContent>;
export declare class TourContent extends BaseEntity {
    name: string;
    description: string;
    content: string;
    lang: string;
    highlight: string[];
    tourId: IdMongodb;
}
export declare const TourContentSchema: mongoose.Schema<TourContent, mongoose.Model<TourContent, any, any, any, mongoose.Document<unknown, any, TourContent> & TourContent & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourContent, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourContent>> & mongoose.FlatRecord<TourContent> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TourContentSchemaFactory: () => mongoose.Schema<TourContent, mongoose.Model<TourContent, any, any, any, mongoose.Document<unknown, any, TourContent> & TourContent & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourContent, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourContent>> & mongoose.FlatRecord<TourContent> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
