import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
export type TourServiceDocument = HydratedDocument<TourService>;
declare class ContentEntity {
    name: string;
    unit: string;
}
export declare class TourService extends BaseEntity {
    content: Record<string, ContentEntity>;
    price: number;
    tourId: IdMongodb;
}
export declare const TourServiceSchema: mongoose.Schema<TourService, mongoose.Model<TourService, any, any, any, mongoose.Document<unknown, any, TourService> & TourService & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourService, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourService>> & mongoose.FlatRecord<TourService> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TourServiceSchemaFactory: () => mongoose.Schema<TourService, mongoose.Model<TourService, any, any, any, mongoose.Document<unknown, any, TourService> & TourService & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourService, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourService>> & mongoose.FlatRecord<TourService> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export {};
