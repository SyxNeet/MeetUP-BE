import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
import mongoose, { HydratedDocument } from 'mongoose';
import { TourType } from '../../tour-type/entities/tour.type.entity';
import { TravelType } from '../../travel-type/entities/travel.type.entity';
import { User } from '@modules/shared/entities/user.entity';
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
    accept_cancel: boolean;
    cancel_before_day: number;
    video: string;
    shortVideo: Files[];
    images: Files[];
    type: TourType;
    travel_type: TravelType[];
    infoOther: Record<string, any>;
    utilitiesIncluded: string[];
    exclusionUtility: string[];
    is_active: boolean;
    content: Record<string, any>;
    author: User;
    vendorId: Vendor;
    startDayRelay: string[];
    video_url: string;
    google_map_url: Record<string, any>;
    trip_advisor_url: string;
    commission_firstdeal: number;
    commission: number;
    rate: number;
    countReview: number;
    extra_service: object[];
    trip_advisor_data: Record<string, any>;
    google_review_data: Record<string, any>;
    status: boolean;
    is_hot: boolean;
    widget_url: string;
}
export declare const TourSchema: mongoose.Schema<Tour, mongoose.Model<Tour, any, any, any, mongoose.Document<unknown, any, Tour> & Tour & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Tour, mongoose.Document<unknown, {}, mongoose.FlatRecord<Tour>> & mongoose.FlatRecord<Tour> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const TourSchemaFactory: () => mongoose.Schema<Tour, mongoose.Model<Tour, any, any, any, mongoose.Document<unknown, any, Tour> & Tour & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Tour, mongoose.Document<unknown, {}, mongoose.FlatRecord<Tour>> & mongoose.FlatRecord<Tour> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
