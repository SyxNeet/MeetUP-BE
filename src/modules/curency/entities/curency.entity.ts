import { BaseEntity } from '@modules/shared/base/base.entity';
import { User } from '@modules/users/entities/user.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';
import { NextFunction } from 'express';

export type CurencyDocument = HydratedDocument<Curency>;

export enum ECurency {
  usd = "usd",
  vnd = "vnd",
  cny = "cny"
}
@Schema({ timestamps: true })
export class Curency extends BaseEntity {
  @Prop({
    required: true,
    enum: ECurency
  })
  slug: string;

  @Prop({
    required: true
  })
  name: string;

  @Prop({
    default: false
  })
  is_default: boolean;

  @Prop({
    required: true,
    default: 1
  })
  transfer: number;

  @Prop({
    required: true,
    default: 1
  })
  buy: number;

  @Prop({
    required: true,
    default: 1
  })
  sell: number;

  @Prop()
  icon: string;

  @Prop({
    required: true
  })
  symbol: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  })
  author: IdMongodb;
}

export const CurencySchema = SchemaFactory.createForClass(Curency);
CurencySchema.index({ slug: -1 }, { unique: true })
export const CurencySchemaFactory = (
) => {
  const main_schema = CurencySchema;
  main_schema.pre('findOneAndDelete', async function (next: NextFunction) {
    // OTHER USEFUL METHOD: getOptions, getPopulatedPaths, getQuery = getFilter, getUpdate
    const user = await this.model.findOne(this.getFilter());
    // await Promise.all([
    //   flash_card_model
    //     .deleteMany({
    //       user: user._id,
    //     })
    //     .exec(),
    //   collection_model
    //     .deleteMany({
    //       user: user._id,
    //     })
    //     .exec(),
    // ]);
    return next();
  });
  // tour_schema.virtual('default_address').get(function (this: TourDocument) {
  //     if (this.address.length) {
  //         return `${(this.address[0].street && ' ') || ''}${this.address[0].city} ${this.address[0].state
  //             } ${this.address[0].country}`;
  //     }
  // });
  return main_schema;
}