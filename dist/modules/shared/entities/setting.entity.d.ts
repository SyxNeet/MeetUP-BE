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
import * as mongoose from 'mongoose';
export type SettingDocument = mongoose.HydratedDocument<Setting>;
export declare class Setting extends BaseEntity {
    data: Record<string, any>[];
    key: string;
}
export declare const SettingSchema: mongoose.Schema<Setting, mongoose.Model<Setting, any, any, any, mongoose.Document<unknown, any, Setting> & Setting & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Setting, mongoose.Document<unknown, {}, mongoose.FlatRecord<Setting>> & mongoose.FlatRecord<Setting> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
export declare const SettingSchemaFactory: () => mongoose.Schema<Setting, mongoose.Model<Setting, any, any, any, mongoose.Document<unknown, any, Setting> & Setting & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Setting, mongoose.Document<unknown, {}, mongoose.FlatRecord<Setting>> & mongoose.FlatRecord<Setting> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
