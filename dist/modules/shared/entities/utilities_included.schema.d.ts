import mongoose, { HydratedDocument } from 'mongoose';
import { User } from './user.entity';
export type UtilitiesIncludedDocument = HydratedDocument<UtilitiesIncluded>;
export declare class UtilitiesIncluded {
    name: string;
    slug: string;
    content: string;
    description: string;
    author: User;
}
export declare const UtilitiesIncludedSchema: mongoose.Schema<UtilitiesIncluded, mongoose.Model<UtilitiesIncluded, any, any, any, mongoose.Document<unknown, any, UtilitiesIncluded> & UtilitiesIncluded & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, UtilitiesIncluded, mongoose.Document<unknown, {}, mongoose.FlatRecord<UtilitiesIncluded>> & mongoose.FlatRecord<UtilitiesIncluded> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
