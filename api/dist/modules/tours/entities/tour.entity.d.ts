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
import { Lang } from '../../../schemas/lang.schame';
import { TourHighlight } from './tour.highlight.schema';
import { TourType } from '../../tour-type/entities/tour.type.entity';
import { TravelType } from '../../../schemas/travel.type.schema';
import { TourPrice } from './tour.price.schema';
import { TourSchedule } from './tour.schedule.schema';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { User } from '@modules/users/entities/user.entity';
export type TourDocument = HydratedDocument<Tour>;
export declare class Tour extends BaseEntity {
    slug: string;
    location_go: string;
    destination: string;
    max_client: number;
    min_client: number;
    lang: Lang[];
    accept_cancel: Boolean;
    cancel_before_day: Number;
    video: String;
    images: Image[];
    type: TourType;
    travel_type: TravelType;
    utilitiesIncluded: String[];
    exclusionUtility: String[];
    price: TourPrice[];
    schedule: TourSchedule[];
    highlight: TourHighlight[];
    author: User;
}
export declare const TourSchema: mongoose.Schema<Tour, mongoose.Model<Tour, any, any, any, mongoose.Document<unknown, any, Tour> & Tour & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Tour, mongoose.Document<unknown, {}, mongoose.FlatRecord<Tour>> & mongoose.FlatRecord<Tour> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TourSchemaFactory: () => mongoose.Schema<Tour, mongoose.Model<Tour, any, any, any, mongoose.Document<unknown, any, Tour> & Tour & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Tour, mongoose.Document<unknown, {}, mongoose.FlatRecord<Tour>> & mongoose.FlatRecord<Tour> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
