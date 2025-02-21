import { BaseEntity } from '@modules/shared/base/base.entity';
import mongoose, { HydratedDocument } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';
export type LangDocument = HydratedDocument<Lang>;
export declare class Lang extends BaseEntity {
    slug: string;
    name: string;
    icon: string;
    translate: string;
    is_default: boolean;
    author: IdMongodb;
}
export declare const LangSchema: mongoose.Schema<Lang, mongoose.Model<Lang, any, any, any, mongoose.Document<unknown, any, Lang> & Lang & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Lang, mongoose.Document<unknown, {}, mongoose.FlatRecord<Lang>> & mongoose.FlatRecord<Lang> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const LangSchemaFactory: () => mongoose.Schema<Lang, mongoose.Model<Lang, any, any, any, mongoose.Document<unknown, any, Lang> & Lang & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Lang, mongoose.Document<unknown, {}, mongoose.FlatRecord<Lang>> & mongoose.FlatRecord<Lang> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
