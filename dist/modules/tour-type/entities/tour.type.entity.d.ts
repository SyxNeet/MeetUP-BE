import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
export type TourTypeDocument = HydratedDocument<TourType>;
export declare class TourType extends BaseEntity {
    name: string;
    slug: string;
    content: string;
    description: string;
    author: IdMongodb;
}
export declare const TourTypeSchema: mongoose.Schema<TourType, mongoose.Model<TourType, any, any, any, mongoose.Document<unknown, any, TourType> & TourType & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourType, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourType>> & mongoose.FlatRecord<TourType> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TourTypeSchemaFactory: () => mongoose.Schema<TourType, mongoose.Model<TourType, any, any, any, mongoose.Document<unknown, any, TourType> & TourType & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourType, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourType>> & mongoose.FlatRecord<TourType> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
