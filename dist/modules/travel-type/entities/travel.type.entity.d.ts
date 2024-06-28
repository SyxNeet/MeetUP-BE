import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Files } from '@modules/files/entities/files.entity';
export type TravelTypeDocument = HydratedDocument<TravelType>;
export declare class TravelType extends BaseEntity {
    name: string;
    slug: string;
    content: string;
    description: string;
    images: Files;
    author: IdMongodb;
}
export declare const TravelTypeSchema: mongoose.Schema<TravelType, mongoose.Model<TravelType, any, any, any, mongoose.Document<unknown, any, TravelType> & TravelType & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TravelType, mongoose.Document<unknown, {}, mongoose.FlatRecord<TravelType>> & mongoose.FlatRecord<TravelType> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TravelTypeSchemaFactory: () => mongoose.Schema<TravelType, mongoose.Model<TravelType, any, any, any, mongoose.Document<unknown, any, TravelType> & TravelType & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TravelType, mongoose.Document<unknown, {}, mongoose.FlatRecord<TravelType>> & mongoose.FlatRecord<TravelType> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
