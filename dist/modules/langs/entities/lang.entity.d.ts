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
export type LangDocument = HydratedDocument<Lang>;
export declare class Lang extends BaseEntity {
    slug: string;
    name: string;
    icon: string;
    is_default: boolean;
    author: IdMongodb;
}
export declare const LangSchema: mongoose.Schema<Lang, mongoose.Model<Lang, any, any, any, mongoose.Document<unknown, any, Lang> & Lang & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Lang, mongoose.Document<unknown, {}, mongoose.FlatRecord<Lang>> & mongoose.FlatRecord<Lang> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const LangSchemaFactory: () => mongoose.Schema<Lang, mongoose.Model<Lang, any, any, any, mongoose.Document<unknown, any, Lang> & Lang & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Lang, mongoose.Document<unknown, {}, mongoose.FlatRecord<Lang>> & mongoose.FlatRecord<Lang> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
