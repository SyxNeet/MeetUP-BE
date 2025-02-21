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
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Location, mongoose.Document<unknown, {}, mongoose.FlatRecord<Location>> & mongoose.FlatRecord<Location> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
export declare const LocationSchemaFactory: () => mongoose.Schema<Location, mongoose.Model<Location, any, any, any, mongoose.Document<unknown, any, Location> & Location & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Location, mongoose.Document<unknown, {}, mongoose.FlatRecord<Location>> & mongoose.FlatRecord<Location> & Required<{
    _id: IdMongodb;
}> & {
    __v: number;
}>;
