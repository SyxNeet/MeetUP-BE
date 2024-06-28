import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
export type FirebaseTokenDocument = HydratedDocument<FirebaseToken>;
export declare class FirebaseToken extends BaseEntity {
    userId: IdMongodb;
    token: string;
}
export declare const FirebaseTokenSchema: mongoose.Schema<FirebaseToken, mongoose.Model<FirebaseToken, any, any, any, mongoose.Document<unknown, any, FirebaseToken> & FirebaseToken & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, FirebaseToken, mongoose.Document<unknown, {}, mongoose.FlatRecord<FirebaseToken>> & mongoose.FlatRecord<FirebaseToken> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const FirebaseTokenSchemaFactory: () => mongoose.Schema<FirebaseToken, mongoose.Model<FirebaseToken, any, any, any, mongoose.Document<unknown, any, FirebaseToken> & FirebaseToken & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, FirebaseToken, mongoose.Document<unknown, {}, mongoose.FlatRecord<FirebaseToken>> & mongoose.FlatRecord<FirebaseToken> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
