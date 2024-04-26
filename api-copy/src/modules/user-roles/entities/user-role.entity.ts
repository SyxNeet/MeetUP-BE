import { BaseEntity } from '@modules/shared/base/base.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Exclude, Expose, Type } from 'class-transformer';
import { HydratedDocument } from 'mongoose';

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
    type: [String],
  })
  @Expose({ name: 'rolelist', toPlainOnly: true })
  rolelist: String[];

  @Prop()
  @Expose()
  _description: string;
}

export const UserRoleSchema = SchemaFactory.createForClass(UserRole);
