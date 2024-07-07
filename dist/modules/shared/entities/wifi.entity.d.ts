import { BaseEntity } from '@modules/shared/base/base.entity';
import * as mongoose from 'mongoose';
export type WifiDocument = mongoose.HydratedDocument<Wifi>;
export declare class Wifi extends BaseEntity {
    name: string;
    vendorId: string;
}
export declare const WifiSchema: mongoose.Schema<Wifi, mongoose.Model<Wifi, any, any, any, mongoose.Document<unknown, any, Wifi> & Wifi & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Wifi, mongoose.Document<unknown, {}, mongoose.FlatRecord<Wifi>> & mongoose.FlatRecord<Wifi> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const WifiSchemaFactory: () => mongoose.Schema<Wifi, mongoose.Model<Wifi, any, any, any, mongoose.Document<unknown, any, Wifi> & Wifi & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Wifi, mongoose.Document<unknown, {}, mongoose.FlatRecord<Wifi>> & mongoose.FlatRecord<Wifi> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
