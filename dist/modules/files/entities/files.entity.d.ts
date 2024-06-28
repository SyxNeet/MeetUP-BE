import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
export type FilesDocument = mongoose.HydratedDocument<Files>;
export declare class Files extends BaseEntity {
    storage: IdMongodb;
    path: any;
    info: any;
    type: string;
    size: number;
    name: string;
    alt: string;
}
export declare const FilesSchema: mongoose.Schema<Files, mongoose.Model<Files, any, any, any, mongoose.Document<unknown, any, Files> & Files & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Files, mongoose.Document<unknown, {}, mongoose.FlatRecord<Files>> & mongoose.FlatRecord<Files> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const FilesSchemaFactory: () => mongoose.Schema<Files, mongoose.Model<Files, any, any, any, mongoose.Document<unknown, any, Files> & Files & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Files, mongoose.Document<unknown, {}, mongoose.FlatRecord<Files>> & mongoose.FlatRecord<Files> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
