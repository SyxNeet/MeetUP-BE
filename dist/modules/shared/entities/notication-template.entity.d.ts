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
import { User } from './user.entity';
import { EStatus } from '../enums/status.enum';
import { BaseEntity } from '../base/base.entity';
import { Files } from '@modules/files/entities/files.entity';
export type NoticationTemplateDocument = HydratedDocument<NoticationTemplate>;
export declare class NoticationTemplate extends BaseEntity {
    content: Record<string, any>;
    name: String;
    description: String;
    timeSend: Date;
    is_full: boolean;
    images: Files;
    userId: User[];
    is_status: EStatus;
    is_now: boolean;
}
export declare const NoticationTemplateSchema: mongoose.Schema<NoticationTemplate, mongoose.Model<NoticationTemplate, any, any, any, mongoose.Document<unknown, any, NoticationTemplate> & NoticationTemplate & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, NoticationTemplate, mongoose.Document<unknown, {}, mongoose.FlatRecord<NoticationTemplate>> & mongoose.FlatRecord<NoticationTemplate> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
export declare const NoticationTemplateSchemaFactory: () => mongoose.Schema<NoticationTemplate, mongoose.Model<NoticationTemplate, any, any, any, mongoose.Document<unknown, any, NoticationTemplate> & NoticationTemplate & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, NoticationTemplate, mongoose.Document<unknown, {}, mongoose.FlatRecord<NoticationTemplate>> & mongoose.FlatRecord<NoticationTemplate> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
