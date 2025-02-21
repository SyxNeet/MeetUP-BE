import mongoose, { HydratedDocument } from 'mongoose';
import { User } from './user.entity';
import { BaseEntity } from '../base/base.entity';
import { Tour } from '@modules/shared/entities/tour.entity';
export type RecentlViewedDocument = HydratedDocument<RecentlViewed>;
export declare class RecentlViewed extends BaseEntity {
    tourId: Tour;
    timestamp: number;
    userId: User;
}
export declare const RecentlViewedSchema: mongoose.Schema<RecentlViewed, mongoose.Model<RecentlViewed, any, any, any, mongoose.Document<unknown, any, RecentlViewed> & RecentlViewed & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, RecentlViewed, mongoose.Document<unknown, {}, mongoose.FlatRecord<RecentlViewed>> & mongoose.FlatRecord<RecentlViewed> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
export declare const RecentlViewedSchemaFactory: () => mongoose.Schema<RecentlViewed, mongoose.Model<RecentlViewed, any, any, any, mongoose.Document<unknown, any, RecentlViewed> & RecentlViewed & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, RecentlViewed, mongoose.Document<unknown, {}, mongoose.FlatRecord<RecentlViewed>> & mongoose.FlatRecord<RecentlViewed> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
