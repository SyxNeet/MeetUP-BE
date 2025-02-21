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
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Collection, mongoose.Document<unknown, {}, mongoose.FlatRecord<Collection>> & mongoose.FlatRecord<Collection> & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
