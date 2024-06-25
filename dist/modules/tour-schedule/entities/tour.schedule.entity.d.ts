import { BaseEntity } from '@modules/shared/base/base.entity';
import mongoose, { HydratedDocument } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';
export type TourScheduleDocument = HydratedDocument<TourSchedule>;
export declare class TourSchedule extends BaseEntity {
    content: Record<string, any>;
    slug: string;
    images: string[];
    transport: string[];
    hotel: string | object;
    tourId: IdMongodb;
}
export declare const TourScheduleSchema: mongoose.Schema<TourSchedule, mongoose.Model<TourSchedule, any, any, any, mongoose.Document<unknown, any, TourSchedule> & TourSchedule & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourSchedule, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourSchedule>> & mongoose.FlatRecord<TourSchedule> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TourScheduleSchemaFactory: () => mongoose.Schema<TourSchedule, mongoose.Model<TourSchedule, any, any, any, mongoose.Document<unknown, any, TourSchedule> & TourSchedule & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourSchedule, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourSchedule>> & mongoose.FlatRecord<TourSchedule> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
