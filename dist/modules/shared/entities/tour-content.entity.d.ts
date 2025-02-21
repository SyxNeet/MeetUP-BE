import { Tour } from '@modules/shared/entities/tour.entity';
import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '../base/base.entity';
export type TourContentDocument = HydratedDocument<TourContent>;
export declare class TourContent extends BaseEntity {
    tourId: Tour;
    lang: string;
    name: string;
    description: string;
    content: string;
    keysearch: string;
    keyword: string[];
    highlight: string[];
    QandA: Record<string, any>[];
    exclusionUtility_input: string[];
    utilitiesIncluded_input: string[];
}
export declare const TourContentSchema: mongoose.Schema<TourContent, mongoose.Model<TourContent, any, any, any, mongoose.Document<unknown, any, TourContent> & TourContent & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourContent, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourContent>> & mongoose.FlatRecord<TourContent> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
export declare const TourContentSchemaFactory: () => mongoose.Schema<TourContent, mongoose.Model<TourContent, any, any, any, mongoose.Document<unknown, any, TourContent> & TourContent & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourContent, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourContent>> & mongoose.FlatRecord<TourContent> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
