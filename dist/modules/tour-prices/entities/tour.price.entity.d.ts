import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
export type TourPriceDocument = HydratedDocument<TourPrice>;
declare class ContentEntity {
    name: string;
}
export declare class TourPrice extends BaseEntity {
    content: Record<string, ContentEntity>;
    price: number;
    tourId: IdMongodb;
    children: any;
}
export declare const TourPriceSchema: mongoose.Schema<TourPrice, mongoose.Model<TourPrice, any, any, any, mongoose.Document<unknown, any, TourPrice> & TourPrice & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourPrice, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourPrice>> & mongoose.FlatRecord<TourPrice> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TourPriceSchemaFactory: () => mongoose.Schema<TourPrice, mongoose.Model<TourPrice, any, any, any, mongoose.Document<unknown, any, TourPrice> & TourPrice & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourPrice, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourPrice>> & mongoose.FlatRecord<TourPrice> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export {};
