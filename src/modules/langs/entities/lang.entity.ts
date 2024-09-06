import { BaseEntity } from '@modules/shared/base/base.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';
import { NextFunction } from 'express';

export type LangDocument = HydratedDocument<Lang>;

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
export class Lang extends BaseEntity {
  @Prop()
  slug: string;

  @Prop()
  name: string;

  @Prop()
  icon: string;

  @Prop()
  translate: string; 

  @Prop({
    default: false
  })
  is_default: boolean;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  })
  author: IdMongodb;
}

export const LangSchema = SchemaFactory.createForClass(Lang);

export const LangSchemaFactory = (
) => {
  const main_schema = LangSchema;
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