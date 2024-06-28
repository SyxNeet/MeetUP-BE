import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
export type SpecialDocument = mongoose.HydratedDocument<Special>;
export declare class Special extends BaseEntity {
    locationId: IdMongodb;
    content: Record<string, any>;
    images: Files;
}
export declare const SpecialSchema: mongoose.Schema<Special, mongoose.Model<Special, any, any, any, mongoose.Document<unknown, any, Special> & Special & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Special, mongoose.Document<unknown, {}, mongoose.FlatRecord<Special>> & mongoose.FlatRecord<Special> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const SpecialSchemaFactory: () => mongoose.Schema<Special, mongoose.Model<Special, any, any, any, mongoose.Document<unknown, any, Special> & Special & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Special, mongoose.Document<unknown, {}, mongoose.FlatRecord<Special>> & mongoose.FlatRecord<Special> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
