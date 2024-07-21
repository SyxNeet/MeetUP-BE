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
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import mongoose, { HydratedDocument } from 'mongoose';
export type TourWeatherDocument = HydratedDocument<TourWeather>;
export declare class TourWeather extends BaseEntity {
    tourId: IdMongodb;
    temperature: string;
    min: string;
    max: string;
    temp: Record<string, any>;
    feels_like: Record<string, any>;
    main: string;
    description: string;
    day: string;
    time: number;
    icon: string;
}
export declare const TourWeatherSchema: mongoose.Schema<TourWeather, mongoose.Model<TourWeather, any, any, any, mongoose.Document<unknown, any, TourWeather> & TourWeather & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourWeather, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourWeather>> & mongoose.FlatRecord<TourWeather> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TourWeatherSchemaFactory: () => mongoose.Schema<TourWeather, mongoose.Model<TourWeather, any, any, any, mongoose.Document<unknown, any, TourWeather> & TourWeather & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourWeather, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourWeather>> & mongoose.FlatRecord<TourWeather> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
