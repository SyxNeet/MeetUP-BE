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
