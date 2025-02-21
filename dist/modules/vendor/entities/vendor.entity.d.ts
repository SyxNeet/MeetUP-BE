import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { EStatus } from '@modules/shared/enums/status.enum';
import { IdMongodb } from '@modules/shared/types/common.type';
import mongoose, { HydratedDocument } from 'mongoose';
export type VendorDocument = HydratedDocument<Vendor>;
export declare class Vendor extends BaseEntity {
    content: Record<string, any>;
    name: string;
    code: string;
    phone: string | null;
    whatsapp: string | null;
    website: string;
    email: string;
    password: string;
    representative: string;
    companyName: string;
    avatar: Files;
    hotline: Record<string, any>;
    is_verify: string;
    is_active: EStatus;
    author: IdMongodb;
}
export declare const VendorSchema: mongoose.Schema<Vendor, mongoose.Model<Vendor, any, any, any, mongoose.Document<unknown, any, Vendor> & Vendor & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Vendor, mongoose.Document<unknown, {}, mongoose.FlatRecord<Vendor>> & mongoose.FlatRecord<Vendor> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const VendorSchemaFactory: () => mongoose.Schema<Vendor, mongoose.Model<Vendor, any, any, any, mongoose.Document<unknown, any, Vendor> & Vendor & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Vendor, mongoose.Document<unknown, {}, mongoose.FlatRecord<Vendor>> & mongoose.FlatRecord<Vendor> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
