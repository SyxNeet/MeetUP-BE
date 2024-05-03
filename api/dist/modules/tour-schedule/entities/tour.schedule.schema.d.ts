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
import mongoose, { HydratedDocument } from 'mongoose';
import { Image } from '../../../schemas/images.schema';
import { User } from '@modules/users/entities/user.entity';
export type TourScheduleDocument = HydratedDocument<TourSchedule>;
export declare class TourSchedule {
    name: string;
    slug: string;
    content: string;
    images: Image[];
    accommodation: string;
    transport: string[];
    activities: string[];
    description: string;
    author: User;
}
export declare const TourScheduleSchema: mongoose.Schema<TourSchedule, mongoose.Model<TourSchedule, any, any, any, mongoose.Document<unknown, any, TourSchedule> & TourSchedule & {
    _id: mongoose.Types.ObjectId;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourSchedule, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourSchedule>> & mongoose.FlatRecord<TourSchedule> & {
    _id: mongoose.Types.ObjectId;
}>;
