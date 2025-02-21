import mongoose, { HydratedDocument } from 'mongoose';
export type MediaDocument = HydratedDocument<Media>;
export declare class Media {
    id: number;
    original: string;
    thumbnail: string;
}
export declare const MediaSchema: mongoose.Schema<Media, mongoose.Model<Media, any, any, any, mongoose.Document<unknown, any, Media> & Media & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Media, mongoose.Document<unknown, {}, mongoose.FlatRecord<Media>> & mongoose.FlatRecord<Media> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
