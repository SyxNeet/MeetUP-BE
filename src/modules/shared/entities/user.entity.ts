import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import mongoose, { Document, HydratedDocument, Model, SchemaTypes } from 'mongoose';
import { NextFunction } from 'express';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { UserRole } from '@modules/user-roles/entities/user-role.entity';
import { FlashCardDocument } from '@modules/flash-cards/entities/flash-card.entity';
import { CollectionDocument } from '@modules/collections/entities/collection.entity';
import { LANGUAGES } from '@modules/shared/types/common.type';
import { Lang } from '@modules/langs/entities/lang.entity';
import { Curency } from '@modules/curency/entities/curency.entity';
import { EStatus } from '@modules/shared/enums/status.enum';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
import { Address, AddressSchema } from './address.entity';
import { Files } from '@modules/files/entities/files.entity';
export enum GENDER {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other',
}

export type UserDocument = HydratedDocument<User>;

@Schema({
  timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  },
  toJSON: {
    getters: true,
    virtuals: true,
  },
})
export class User extends BaseEntity {
  // @Prop({
  //   required: true,
  //   minlength: 2,
  //   maxlength: 60,
  //   set: (first_name: string) => {
  //     return first_name.trim();
  //   },
  // })
  // first_name: string;

  // @Prop({
  //   // required: true,
  //   // minlength: 2,
  //   // maxlength: 60,
  //   // set: (last_name: string) => {
  //   //   return last_name.trim();
  //   // },
  // })
  // last_name: string;

  @Prop({
  })
  name: string;

  @Prop({
    match: /^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/,
  })
  birthday: string;

  @Prop({
    required: true,
    unique: true,
  })
  username: string;

  @Prop({
    match: /^([+]\d{2})?\d{10}$/,
    // get: (phone_number: string) => {
    //   if (!phone_number) {
    //     return;
    //   }
    //   const last_four_digits = phone_number.slice(phone_number.length - 4);
    //   return `***-***-${last_four_digits}`;
    // },
  })
  phone: string;

  @Prop({
    match: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
  })
  // @Expose({ name: 'mail', toPlainOnly: true })
  email: string;

  @Prop({
    required: true,
  })
  @Exclude()
  password: string;

  @Prop()
  email_verified_at: string | null;

  @Prop({
    type: [
      {
        type: AddressSchema,
      },
    ],
  })
  @Type(() => Address)
  address: Address[];

  @Prop({
    type: String,
    enum: EStatus,
    default: EStatus.approved,
  })
  is_active: EStatus;

  @Prop({ default: 0 })
  price: number;

  @Prop({
    enum: GENDER,
  })
  gender: GENDER;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: UserRole.name,
  })
  @Type(() => UserRole)
  @Transform(
    (value) => value.obj?.role?.name,
    { toClassOnly: true },
  )
  role: UserRole;

  @Prop({
  })
  avatar: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: Files.name,
    autopopulate: true,
  })
  photo: Files;

  @Prop({
    type: [String],
    enum: LANGUAGES,
  })
  interested_languages: LANGUAGES[];

  @Prop({
    default: 'cus_mock_id',
  })
  @Exclude()
  stripe_customer_id: string;

  @Prop()
  @Exclude()
  current_refresh_token: string;

  @Prop({
    type: SchemaTypes.Mixed,
  })
  google: Record<string, any>;

  @Prop({
    type: SchemaTypes.Mixed,
  })
  facebook: Record<string, any>;

  @Prop({
    type: SchemaTypes.Mixed,
  })
  whatsapp: Record<string, any>;

  @Prop({
    type: SchemaTypes.Mixed,
  })
  apple: Record<string, any>;

  @Prop({
    type: SchemaTypes.Mixed,
  })
  wechat: Record<string, any>;

  @Prop({ default: null })
  last_logout: Date;

  @Prop({ default: null })
  last_login: Date;

  @Prop({ default: true })
  first_login: boolean;

  @Prop({
    // required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: Curency.name,
  })
  curency: Curency;

  @Prop({
    // required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: Lang.name,
  })
  lang: Lang;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: Vendor.name,
    autopopulate: true,
  })
  @Type(() => Vendor)
  @Transform(
    (value) => value.obj.id,
    { toClassOnly: true },
  )
  provider_code: Vendor;

  @Prop({
    type: String,
  })
  whatsapp_contact: string;

  @Prop({
    type: Boolean,
    default: true
  })
  notication: boolean;

  @Prop({
    type: Boolean,
    default: true
  })
  localtion: boolean;

  @Prop({
    type: Boolean,
    default: true
  })
  isFirstOrder: boolean;

  // @Expose({ name: 'full_name' })
  // get fullName(): string {
  //   return `${this.first_name} ${this.last_name}`;
  // }
}

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index({ email: -1 })
UserSchema.index({ whatsapp_contact: -1 })
export const UserSchemaFactory = (
  flash_card_model: Model<FlashCardDocument>,
  collection_model: Model<CollectionDocument>,
) => {
  const user_schema = UserSchema;

  user_schema.pre('findOneAndDelete', async function (next: NextFunction) {
    // OTHER USEFUL METHOD: getOptions, getPopulatedPaths, getQuery = getFilter, getUpdate
    const user = await this.model.findOne(this.getFilter());
    await Promise.all([
      flash_card_model
        .deleteMany({
          user: user._id,
        })
        .exec(),
      collection_model
        .deleteMany({
          user: user._id,
        })
        .exec(),
    ]);
    return next();
  });
  user_schema.virtual('default_address').get(function (this: UserDocument) {
    if (this.address.length) {
      return `${(this.address[0].street && ' ') || ''}${this.address[0].city} ${this.address[0].state
        } ${this.address[0].country}`;
    }
  });
  return user_schema;
};
