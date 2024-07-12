import { BaseEntity } from '@modules/shared/base/base.entity';
import { HydratedDocument, SchemaTypes } from 'mongoose';
import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { NextFunction } from 'express';

export type CommisisonDocument = HydratedDocument<Commission>;

export enum COMMISSION_TYPE {
  COMMISISON = 'COMMISISON',
  COMMISSION_FIRST_DEAL = 'COMMISSION_FIRST_DEAL',
}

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
export class Commission extends BaseEntity {
  @Prop({
    type: SchemaTypes.ObjectId,
    required: true,
  })
  order_id: string;

  @Prop({
    type: Number,
    required: true,
  })
  commisison: number;

  @Prop({
    type: String,
    default: COMMISSION_TYPE.COMMISISON,
    enum: COMMISSION_TYPE,
  })
  commisison_type: COMMISSION_TYPE;
}

export const CommissionSchema = SchemaFactory.createForClass(Commission);
CommissionSchema.index({ order_id: -1 });

export const CommisisonSchemaFactory = () => {
  const main_schema = CommissionSchema;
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
};
