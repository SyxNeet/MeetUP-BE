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
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
export type SpecialDocument = mongoose.HydratedDocument<Special>;
export declare class Special extends BaseEntity {
    locationId: IdMongodb;
    content: Record<string, any>;
    images: Files;
}
export declare const SpecialSchema: mongoose.Schema<Special, mongoose.Model<Special, any, any, any, mongoose.Document<unknown, any, Special> & Special & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Special, mongoose.Document<unknown, {}, mongoose.FlatRecord<Special>> & mongoose.FlatRecord<Special> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const SpecialSchemaFactory: () => mongoose.Schema<Special, mongoose.Model<Special, any, any, any, mongoose.Document<unknown, any, Special> & Special & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Special, mongoose.Document<unknown, {}, mongoose.FlatRecord<Special>> & mongoose.FlatRecord<Special> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
