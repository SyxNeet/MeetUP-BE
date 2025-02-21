import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import mongoose, { HydratedDocument } from 'mongoose';
export type TourCalendarDocument = HydratedDocument<TourCalendar>;
export declare class TourCalendar extends BaseEntity {
    day: string;
    type: string;
    tourId: IdMongodb;
}
export declare const TourCalendarSchema: mongoose.Schema<TourCalendar, mongoose.Model<TourCalendar, any, any, any, mongoose.Document<unknown, any, TourCalendar> & TourCalendar & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourCalendar, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourCalendar>> & mongoose.FlatRecord<TourCalendar> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const TourCalendarSchemaFactory: () => mongoose.Schema<TourCalendar, mongoose.Model<TourCalendar, any, any, any, mongoose.Document<unknown, any, TourCalendar> & TourCalendar & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourCalendar, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourCalendar>> & mongoose.FlatRecord<TourCalendar> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
