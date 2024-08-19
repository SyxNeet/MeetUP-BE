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
import mongoose, { HydratedDocument } from 'mongoose';
import { Permission } from '@modules/permissions/entities/permission.entity';
export type UserRoleDocument = HydratedDocument<UserRole>;
export declare enum USER_ROLE {
    SUPERADMIN = "SuperAdmin",
    ADMIN = "Admin",
    USER = "User",
    VENDOR = "Vendor"
}
export declare class UserRole extends BaseEntity {
    name: string;
    permissions: Permission[];
    _description: string;
}
export declare const UserRoleSchema: mongoose.Schema<UserRole, mongoose.Model<UserRole, any, any, any, mongoose.Document<unknown, any, UserRole> & UserRole & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, UserRole, mongoose.Document<unknown, {}, mongoose.FlatRecord<UserRole>> & mongoose.FlatRecord<UserRole> & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}>>;
