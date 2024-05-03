import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, ObjectId } from 'mongoose';
import { Image } from '../../shared/entities/images.schema';
import { Lang } from '../../shared/entities/lang.entity';
import { TourHighlight } from '../../tour-higlights/entities/tour.highlight.entity';
import { NextFunction } from 'express';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { User } from '@modules/users/entities/user.entity';
import { Transform, Type } from 'class-transformer';
import { IdMongodb } from '@modules/shared/types/common.type';

export type TourTypeDocument = HydratedDocument<TourType>;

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
export class TourType extends BaseEntity {
  @Prop({
    required: true,
    unique: true,
  })
  name: string;

  @Prop()
  slug: string;

  @Prop()
  content: string;

  @Prop()
  description: string;

  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name,
  })
  @Type(() => User)
  @Transform(
    (value) => value.obj.id,
    { toClassOnly: true },
  )
  author: IdMongodb;
}

export const TourTypeSchema = SchemaFactory.createForClass(TourType);
TourTypeSchema.index({ name: -1 }, { unique: true });

export const TourTypeSchemaFactory = (
) => {
  const main_schema = TourTypeSchema;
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