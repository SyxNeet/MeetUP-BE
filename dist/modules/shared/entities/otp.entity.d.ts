import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
export type OtpDocument = mongoose.HydratedDocument<Otp>;
export declare class Otp extends BaseEntity {
    phone: string;
    otp: string;
    day: string;
    status: boolean;
}
export declare const OtpSchema: mongoose.Schema<Otp, mongoose.Model<Otp, any, any, any, mongoose.Document<unknown, any, Otp> & Otp & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Otp, mongoose.Document<unknown, {}, mongoose.FlatRecord<Otp>> & mongoose.FlatRecord<Otp> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
