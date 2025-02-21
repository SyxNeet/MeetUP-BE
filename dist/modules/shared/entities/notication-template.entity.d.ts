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
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, NoticationTemplate, mongoose.Document<unknown, {}, mongoose.FlatRecord<NoticationTemplate>> & mongoose.FlatRecord<NoticationTemplate> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
export declare const NoticationTemplateSchemaFactory: () => mongoose.Schema<NoticationTemplate, mongoose.Model<NoticationTemplate, any, any, any, mongoose.Document<unknown, any, NoticationTemplate> & NoticationTemplate & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, NoticationTemplate, mongoose.Document<unknown, {}, mongoose.FlatRecord<NoticationTemplate>> & mongoose.FlatRecord<NoticationTemplate> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
