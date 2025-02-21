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
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Notication, mongoose.Document<unknown, {}, mongoose.FlatRecord<Notication>> & mongoose.FlatRecord<Notication> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
export declare const NoticationSchemaFactory: () => mongoose.Schema<Notication, mongoose.Model<Notication, any, any, any, mongoose.Document<unknown, any, Notication> & Notication & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Notication, mongoose.Document<unknown, {}, mongoose.FlatRecord<Notication>> & mongoose.FlatRecord<Notication> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
