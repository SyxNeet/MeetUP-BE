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
import { User } from '@modules/shared/entities/user.entity';
import * as mongoose from 'mongoose';
export declare enum COLLECTION_LEVEL {
    EASY = "easy",
    MEDIUM = "medium",
    HARD = "hard",
    CHAOS = "chaos"
}
export type CollectionDocument = mongoose.HydratedDocument<Collection>;
export declare class Collection extends BaseEntity {
    name: string;
    description: string;
    level: COLLECTION_LEVEL;
    order: number;
    image: string;
    total_flash_cards: number;
    is_public: boolean;
    user: User;
}
export declare const CollectionSchema: mongoose.Schema<Collection, mongoose.Model<Collection, any, any, any, mongoose.Document<unknown, any, Collection> & Collection & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Collection, mongoose.Document<unknown, {}, mongoose.FlatRecord<Collection>> & mongoose.FlatRecord<Collection> & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}>>;
