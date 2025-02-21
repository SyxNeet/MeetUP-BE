import { BaseEntity } from '@modules/shared/base/base.entity';
import * as mongoose from 'mongoose';
export type SettingDocument = mongoose.HydratedDocument<Setting>;
export declare class Setting extends BaseEntity {
    data: Record<string, any>[];
    key: string;
}
export declare const SettingSchema: mongoose.Schema<Setting, mongoose.Model<Setting, any, any, any, mongoose.Document<unknown, any, Setting> & Setting & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Setting, mongoose.Document<unknown, {}, mongoose.FlatRecord<Setting>> & mongoose.FlatRecord<Setting> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
export declare const SettingSchemaFactory: () => mongoose.Schema<Setting, mongoose.Model<Setting, any, any, any, mongoose.Document<unknown, any, Setting> & Setting & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Setting, mongoose.Document<unknown, {}, mongoose.FlatRecord<Setting>> & mongoose.FlatRecord<Setting> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
