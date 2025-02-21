import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Files } from '@modules/files/entities/files.entity';
import { Category } from './categories.entity';
import { Location } from './location.entity';
export type NewDocument = HydratedDocument<New>;
export declare class New extends BaseEntity {
    content: Record<string, any>;
    images: Files;
    timeStart: Date;
    timeEnd: Date;
    isFullDay: boolean;
    is_active: boolean;
    locationId: Location[];
    categoryId: Category;
}
export declare const NewSchema: mongoose.Schema<New, mongoose.Model<New, any, any, any, mongoose.Document<unknown, any, New> & New & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, New, mongoose.Document<unknown, {}, mongoose.FlatRecord<New>> & mongoose.FlatRecord<New> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const NewSchemaFactory: () => mongoose.Schema<New, mongoose.Model<New, any, any, any, mongoose.Document<unknown, any, New> & New & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, New, mongoose.Document<unknown, {}, mongoose.FlatRecord<New>> & mongoose.FlatRecord<New> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
