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
import { BaseEntity } from '../base/base.entity';
import { Files } from '@modules/files/entities/files.entity';
import { NoticationTemplate } from './notication-template.entity';
export type NoticationDocument = HydratedDocument<Notication>;
export declare class Notication extends BaseEntity {
    data: Record<string, any>;
    title: string;
    content: string;
    type: string;
    is_read: boolean;
    is_status: boolean;
    images: Files;
    userId: User;
    templateId: NoticationTemplate;
}
export declare const NoticationSchema: mongoose.Schema<Notication, mongoose.Model<Notication, any, any, any, mongoose.Document<unknown, any, Notication> & Notication & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Notication, mongoose.Document<unknown, {}, mongoose.FlatRecord<Notication>> & mongoose.FlatRecord<Notication> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
export declare const NoticationSchemaFactory: () => mongoose.Schema<Notication, mongoose.Model<Notication, any, any, any, mongoose.Document<unknown, any, Notication> & Notication & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Notication, mongoose.Document<unknown, {}, mongoose.FlatRecord<Notication>> & mongoose.FlatRecord<Notication> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
