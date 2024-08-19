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
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
export type WifiDocument = mongoose.HydratedDocument<Wifi>;
export declare class Wifi extends BaseEntity {
    name: string;
    vendorId: Vendor;
}
export declare const WifiSchema: mongoose.Schema<Wifi, mongoose.Model<Wifi, any, any, any, mongoose.Document<unknown, any, Wifi> & Wifi & Required<{
    _id: IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Wifi, mongoose.Document<unknown, {}, mongoose.FlatRecord<Wifi>> & mongoose.FlatRecord<Wifi> & Required<{
    _id: IdMongodb;
}>>;
export declare const WifiSchemaFactory: () => mongoose.Schema<Wifi, mongoose.Model<Wifi, any, any, any, mongoose.Document<unknown, any, Wifi> & Wifi & Required<{
    _id: IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Wifi, mongoose.Document<unknown, {}, mongoose.FlatRecord<Wifi>> & mongoose.FlatRecord<Wifi> & Required<{
    _id: IdMongodb;
}>>;
