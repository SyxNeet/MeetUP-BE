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
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, UserRole, mongoose.Document<unknown, {}, mongoose.FlatRecord<UserRole>> & mongoose.FlatRecord<UserRole> & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
