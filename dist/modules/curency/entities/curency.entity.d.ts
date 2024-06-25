import { BaseEntity } from '@modules/shared/base/base.entity';
import mongoose, { HydratedDocument } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';
export type CurencyDocument = HydratedDocument<Curency>;
export declare enum ECurency {
    usd = "usd",
    vnd = "vnd",
    cny = "cny"
}
export declare class Curency extends BaseEntity {
    slug: string;
    name: string;
    is_default: boolean;
    transfer: number;
    buy: number;
    sell: number;
    icon: string;
    symbol: string;
    author: IdMongodb;
}
export declare const CurencySchema: mongoose.Schema<Curency, mongoose.Model<Curency, any, any, any, mongoose.Document<unknown, any, Curency> & Curency & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Curency, mongoose.Document<unknown, {}, mongoose.FlatRecord<Curency>> & mongoose.FlatRecord<Curency> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const CurencySchemaFactory: () => mongoose.Schema<Curency, mongoose.Model<Curency, any, any, any, mongoose.Document<unknown, any, Curency> & Curency & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Curency, mongoose.Document<unknown, {}, mongoose.FlatRecord<Curency>> & mongoose.FlatRecord<Curency> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
