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
import { Lang } from '../../../schemas/lang.entity';
import { User } from '@modules/users/entities/user.entity';
export type TourHighlightDocument = HydratedDocument<TourHighlight>;
export declare class TourHighlight {
    name: string;
    lang: Lang[];
    author: User;
}
export declare const TourHighlightSchema: mongoose.Schema<TourHighlight, mongoose.Model<TourHighlight, any, any, any, mongoose.Document<unknown, any, TourHighlight> & TourHighlight & {
    _id: mongoose.Types.ObjectId;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourHighlight, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourHighlight>> & mongoose.FlatRecord<TourHighlight> & {
    _id: mongoose.Types.ObjectId;
}>;
