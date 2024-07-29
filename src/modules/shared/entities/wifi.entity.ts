import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { NextFunction } from 'express';
import * as mongoose from 'mongoose';
import { Location } from './location.entity';
import { Tour } from '@modules/shared/entities/tour.entity';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
import { Transform, Type } from 'class-transformer';

export type WifiDocument = mongoose.HydratedDocument<Wifi>;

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
export class Wifi extends BaseEntity {
    @Prop({
        type: String,
        required: true
    })
    name: string;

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
    vendorId: string;
}

export const WifiSchema = SchemaFactory.createForClass(Wifi);
WifiSchema.index({ name: -1 }, { unique: true })
export const WifiSchemaFactory = (
) => {
    const main_schema = WifiSchema;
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
