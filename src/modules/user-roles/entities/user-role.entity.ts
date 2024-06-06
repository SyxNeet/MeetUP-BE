import { BaseEntity } from '@modules/shared/base/base.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Exclude, Expose, Type } from 'class-transformer';
import mongoose, { Document, HydratedDocument } from 'mongoose';
import { Permission } from '@modules/permissions/entities/permission.entity';

export type UserRoleDocument = HydratedDocument<UserRole>;

export enum USER_ROLE {
  SUPERADMIN = 'SuperAdmin',
  ADMIN = 'Admin',
  USER = 'User',
  VENDOR = 'Vendor',
}

@Schema({
  collection: 'user-roles',
  timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  },
})
@Exclude()
export class UserRole extends BaseEntity {
  @Prop({
    unique: true,
    default: USER_ROLE.USER,
    enum: USER_ROLE,
    required: true,
  })
  @Expose({ name: 'role', toPlainOnly: true }) // Will not working with @Exclude decorate for class
  name: string;

  @Prop({
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: Permission.name,
        autopopulate: true,
      },
    ],
  })
  @Expose({ name: 'role', toPlainOnly: true })
  permissions: Permission[];

  @Prop()
  @Expose()
  _description: string;
}

export const UserRoleSchema = SchemaFactory.createForClass(UserRole);
