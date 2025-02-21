import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import mongoose, { HydratedDocument } from 'mongoose';
import { Files } from '@modules/files/entities/files.entity';
export type TourScheduleDocument = HydratedDocument<TourSchedule>;
export declare class TourSchedule extends BaseEntity {
    content: Record<string, any>;
    slug: string;
    images: Files[];
    transport: string[];
    hotel: string | object;
    tourId: IdMongodb;
}
export declare const TourScheduleSchema: mongoose.Schema<TourSchedule, mongoose.Model<TourSchedule, any, any, any, mongoose.Document<unknown, any, TourSchedule> & TourSchedule & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourSchedule, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourSchedule>> & mongoose.FlatRecord<TourSchedule> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const TourScheduleSchemaFactory: () => mongoose.Schema<TourSchedule, mongoose.Model<TourSchedule, any, any, any, mongoose.Document<unknown, any, TourSchedule> & TourSchedule & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourSchedule, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourSchedule>> & mongoose.FlatRecord<TourSchedule> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
