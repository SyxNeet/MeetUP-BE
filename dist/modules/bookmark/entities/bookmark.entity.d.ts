import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
export type BookmarkDocument = mongoose.HydratedDocument<Bookmark>;
export declare class Bookmark extends BaseEntity {
    product_id: IdMongodb;
    customer_id: IdMongodb;
}
export declare const BookmarkSchema: mongoose.Schema<Bookmark, mongoose.Model<Bookmark, any, any, any, mongoose.Document<unknown, any, Bookmark> & Bookmark & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Bookmark, mongoose.Document<unknown, {}, mongoose.FlatRecord<Bookmark>> & mongoose.FlatRecord<Bookmark> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
