import { BaseEntity } from '@modules/shared/base/base.entity';
import * as mongoose from 'mongoose';
import { IdMongodb } from '../types/common.type';
export type WalletDocument = mongoose.HydratedDocument<Wallet>;
export declare class Wallet extends BaseEntity {
    userId: IdMongodb;
    type: string;
    vpc_TokenNum: string;
    vpc_TokenExp: string;
    vpc_Card: string;
    vpc_CardUid: string;
    vpc_CardNum: string;
    vpc_ItaBank: string;
    data: Record<string, any>;
    status: string;
    messager: string;
}
export declare const WalletSchema: mongoose.Schema<Wallet, mongoose.Model<Wallet, any, any, any, mongoose.Document<unknown, any, Wallet> & Wallet & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Wallet, mongoose.Document<unknown, {}, mongoose.FlatRecord<Wallet>> & mongoose.FlatRecord<Wallet> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const WalletSchemaFactory: () => mongoose.Schema<Wallet, mongoose.Model<Wallet, any, any, any, mongoose.Document<unknown, any, Wallet> & Wallet & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Wallet, mongoose.Document<unknown, {}, mongoose.FlatRecord<Wallet>> & mongoose.FlatRecord<Wallet> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
