import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import * as mongoose from 'mongoose';
export type HistorySearchDocument = mongoose.HydratedDocument<HistorySearch>;
export declare class HistorySearch extends BaseEntity {
    searchText: string;
    userId: IdMongodb;
}
export declare const HistorySearchSchema: mongoose.Schema<HistorySearch, mongoose.Model<HistorySearch, any, any, any, mongoose.Document<unknown, any, HistorySearch> & HistorySearch & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, HistorySearch, mongoose.Document<unknown, {}, mongoose.FlatRecord<HistorySearch>> & mongoose.FlatRecord<HistorySearch> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const HistorySearchSchemaFactory: () => mongoose.Schema<HistorySearch, mongoose.Model<HistorySearch, any, any, any, mongoose.Document<unknown, any, HistorySearch> & HistorySearch & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, HistorySearch, mongoose.Document<unknown, {}, mongoose.FlatRecord<HistorySearch>> & mongoose.FlatRecord<HistorySearch> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
