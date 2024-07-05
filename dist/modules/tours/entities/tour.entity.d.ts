import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import mongoose, { HydratedDocument } from 'mongoose';
import { TourType } from '../../tour-type/entities/tour.type.entity';
import { TravelType } from '../../travel-type/entities/travel.type.entity';
export type TourDocument = HydratedDocument<Tour>;
export declare class Tour extends BaseEntity {
    slug: string;
    location_go: any[];
    destination: any;
    max_client: number;
    min_client: number;
    numberOfDays: number;
    numberOfNights: number;
    sale_price: number;
    price: number;
    regular_price: string;
    lang: string[];
    langs: string[];
    accept_cancel: Boolean;
    cancel_before_day: Number;
    video: string;
    shortVideo: Files[];
    images: Files[];
    type: TourType;
    travel_type: TravelType[];
    utilitiesIncluded: String[];
    exclusionUtility: String[];
    is_active: boolean;
    content: Record<string, any>;
    author: IdMongodb;
    vendorId: IdMongodb;
    startDayRelay: string[];
    video_url: string;
    google_map_url: string;
    trip_advisor_url: string;
    commission_firstdeal: number;
    commission: number;
    rate: number;
    countReview: number;
    extra_service: object[];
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
