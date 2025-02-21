import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
import { Location } from './location.entity';
import { Tour } from '@modules/shared/entities/tour.entity';
export type GiftDocument = mongoose.HydratedDocument<Gift>;
export declare class Gift extends BaseEntity {
    content: Record<string, any>;
    price: number;
    tourId: Tour[];
    locationId: Location[];
    images: Files[];
}
export declare const GiftSchema: mongoose.Schema<Gift, mongoose.Model<Gift, any, any, any, mongoose.Document<unknown, any, Gift> & Gift & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Gift, mongoose.Document<unknown, {}, mongoose.FlatRecord<Gift>> & mongoose.FlatRecord<Gift> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const GiftSchemaFactory: () => mongoose.Schema<Gift, mongoose.Model<Gift, any, any, any, mongoose.Document<unknown, any, Gift> & Gift & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Gift, mongoose.Document<unknown, {}, mongoose.FlatRecord<Gift>> & mongoose.FlatRecord<Gift> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
