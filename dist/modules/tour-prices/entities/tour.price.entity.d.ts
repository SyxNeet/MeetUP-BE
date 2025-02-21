import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import mongoose, { HydratedDocument } from 'mongoose';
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
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourPrice, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourPrice>> & mongoose.FlatRecord<TourPrice> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const TourPriceSchemaFactory: () => mongoose.Schema<TourPrice, mongoose.Model<TourPrice, any, any, any, mongoose.Document<unknown, any, TourPrice> & TourPrice & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourPrice, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourPrice>> & mongoose.FlatRecord<TourPrice> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export {};
