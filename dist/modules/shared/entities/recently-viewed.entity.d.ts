/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
/// <reference types="mongoose/types/inferrawdoctype" />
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
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, RecentlViewed, mongoose.Document<unknown, {}, mongoose.FlatRecord<RecentlViewed>> & mongoose.FlatRecord<RecentlViewed> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
export declare const RecentlViewedSchemaFactory: () => mongoose.Schema<RecentlViewed, mongoose.Model<RecentlViewed, any, any, any, mongoose.Document<unknown, any, RecentlViewed> & RecentlViewed & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, RecentlViewed, mongoose.Document<unknown, {}, mongoose.FlatRecord<RecentlViewed>> & mongoose.FlatRecord<RecentlViewed> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
