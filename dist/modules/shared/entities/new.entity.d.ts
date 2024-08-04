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
import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Files } from '@modules/files/entities/files.entity';
import { Category } from './categories.entity';
import { Location } from './location.entity';
export type NewDocument = HydratedDocument<New>;
export declare class New extends BaseEntity {
    content: Record<string, any>;
    images: Files;
    timeStart: Date;
    timeEnd: Date;
    isFullDay: boolean;
    is_active: boolean;
    locationId: Location[];
    categoryId: Category;
}
export declare const NewSchema: mongoose.Schema<New, mongoose.Model<New, any, any, any, mongoose.Document<unknown, any, New> & New & Required<{
    _id: IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, New, mongoose.Document<unknown, {}, mongoose.FlatRecord<New>> & mongoose.FlatRecord<New> & Required<{
    _id: IdMongodb;
}>>;
export declare const NewSchemaFactory: () => mongoose.Schema<New, mongoose.Model<New, any, any, any, mongoose.Document<unknown, any, New> & New & Required<{
    _id: IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, New, mongoose.Document<unknown, {}, mongoose.FlatRecord<New>> & mongoose.FlatRecord<New> & Required<{
    _id: IdMongodb;
}>>;
