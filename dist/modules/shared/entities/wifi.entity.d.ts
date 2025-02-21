import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
export type WifiDocument = mongoose.HydratedDocument<Wifi>;
export declare class Wifi extends BaseEntity {
    name: string;
    vendorId: Vendor;
}
export declare const WifiSchema: mongoose.Schema<Wifi, mongoose.Model<Wifi, any, any, any, mongoose.Document<unknown, any, Wifi> & Wifi & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Wifi, mongoose.Document<unknown, {}, mongoose.FlatRecord<Wifi>> & mongoose.FlatRecord<Wifi> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const WifiSchemaFactory: () => mongoose.Schema<Wifi, mongoose.Model<Wifi, any, any, any, mongoose.Document<unknown, any, Wifi> & Wifi & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Wifi, mongoose.Document<unknown, {}, mongoose.FlatRecord<Wifi>> & mongoose.FlatRecord<Wifi> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
