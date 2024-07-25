import { IdMongodb } from '../types/common.type';
export declare class BaseEntity {
    _id?: IdMongodb;
    id?: string;
    deleted_at?: Date;
    created_at: Date;
    updated_at: Date;
}
