import { ObjectId } from 'mongoose';
export declare class BaseEntity {
    _id?: ObjectId | string;
    id?: string;
    deleted_at?: Date;
    created_at: Date;
    updated_at: Date;
}
