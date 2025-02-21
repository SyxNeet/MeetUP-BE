import { BaseEntity } from '@modules/shared/base/base.entity';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from './user.entity';
export type ImageDocument = HydratedDocument<Image>;
export declare class Image extends BaseEntity {
    url: string;
    slug: string;
    type: string;
    alt: string;
    author: User;
}
export declare const ImageSchema: mongoose.Schema<Image, mongoose.Model<Image, any, any, any, mongoose.Document<unknown, any, Image> & Image & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Image, mongoose.Document<unknown, {}, mongoose.FlatRecord<Image>> & mongoose.FlatRecord<Image> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
