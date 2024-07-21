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
import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { EStatus } from '@modules/shared/enums/status.enum';
import { TravelType } from '@modules/travel-type/entities/travel.type.entity';
import * as mongoose from 'mongoose';
import { IdMongodb } from '../types/common.type';
export type LocationDocument = mongoose.HydratedDocument<Location>;
export declare class Location extends BaseEntity {
    content: Record<string, any>;
    images: Files;
    travelTypeList: TravelType[];
    location: any;
    map: any;
    special: any;
    gift: IdMongodb;
    is_active: EStatus;
}
export declare const LocationSchema: mongoose.Schema<Location, mongoose.Model<Location, any, any, any, mongoose.Document<unknown, any, Location> & Location & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Location, mongoose.Document<unknown, {}, mongoose.FlatRecord<Location>> & mongoose.FlatRecord<Location> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const LocationSchemaFactory: () => mongoose.Schema<Location, mongoose.Model<Location, any, any, any, mongoose.Document<unknown, any, Location> & Location & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Location, mongoose.Document<unknown, {}, mongoose.FlatRecord<Location>> & mongoose.FlatRecord<Location> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
