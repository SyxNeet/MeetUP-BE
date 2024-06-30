import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
export type GiftDocument = mongoose.HydratedDocument<Gift>;
export declare class Gift extends BaseEntity {
    content: Record<string, any>;
    price: number;
    tourId: IdMongodb[];
    locationId: IdMongodb[];
    images: Files[];
}
export declare const GiftSchema: mongoose.Schema<Gift, mongoose.Model<Gift, any, any, any, mongoose.Document<unknown, any, Gift> & Gift & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Gift, mongoose.Document<unknown, {}, mongoose.FlatRecord<Gift>> & mongoose.FlatRecord<Gift> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const GiftSchemaFactory: () => mongoose.Schema<Gift, mongoose.Model<Gift, any, any, any, mongoose.Document<unknown, any, Gift> & Gift & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Gift, mongoose.Document<unknown, {}, mongoose.FlatRecord<Gift>> & mongoose.FlatRecord<Gift> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
