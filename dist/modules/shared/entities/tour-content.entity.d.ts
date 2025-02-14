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
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourContent, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourContent>> & mongoose.FlatRecord<TourContent> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
export declare const TourContentSchemaFactory: () => mongoose.Schema<TourContent, mongoose.Model<TourContent, any, any, any, mongoose.Document<unknown, any, TourContent> & TourContent & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourContent, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourContent>> & mongoose.FlatRecord<TourContent> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
