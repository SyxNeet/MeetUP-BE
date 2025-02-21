import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
export type StorageDocument = mongoose.HydratedDocument<Storage>;
export declare class Storage extends BaseEntity {
    domain: string;
    tyle: string;
    config: any;
}
export declare const StorageSchema: mongoose.Schema<Storage, mongoose.Model<Storage, any, any, any, mongoose.Document<unknown, any, Storage> & Storage & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Storage, mongoose.Document<unknown, {}, mongoose.FlatRecord<Storage>> & mongoose.FlatRecord<Storage> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
