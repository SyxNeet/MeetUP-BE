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
import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { EStatus } from '@modules/shared/enums/status.enum';
import { IdMongodb } from '@modules/shared/types/common.type';
import mongoose, { HydratedDocument } from 'mongoose';
export type VendorDocument = HydratedDocument<Vendor>;
export declare class Vendor extends BaseEntity {
    content: Record<string, any>;
    name: string;
    code: string;
    phone: string | null;
    whatsapp: string | null;
    website: string;
    email: string;
    representative: string;
    companyName: string;
    avatar: Files;
    hotline: Record<string, any>;
    is_verify: string;
    is_active: EStatus;
    author: IdMongodb;
}
export declare const VendorSchema: mongoose.Schema<Vendor, mongoose.Model<Vendor, any, any, any, mongoose.Document<unknown, any, Vendor> & Vendor & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Vendor, mongoose.Document<unknown, {}, mongoose.FlatRecord<Vendor>> & mongoose.FlatRecord<Vendor> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const VendorSchemaFactory: () => mongoose.Schema<Vendor, mongoose.Model<Vendor, any, any, any, mongoose.Document<unknown, any, Vendor> & Vendor & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Vendor, mongoose.Document<unknown, {}, mongoose.FlatRecord<Vendor>> & mongoose.FlatRecord<Vendor> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
