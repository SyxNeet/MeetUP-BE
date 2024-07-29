import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { NextFunction } from 'express';
import * as mongoose from 'mongoose';
import { Location } from './location.entity';
import { Tour } from '@modules/shared/entities/tour.entity';

export type GiftDocument = mongoose.HydratedDocument<Gift>;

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
export class Gift extends BaseEntity {
    @Prop({
        type: mongoose.SchemaTypes.Mixed,
        required: true
    })
    content: Record<string, any>;

    @Prop({
        type: Number,
        required: true
    })
    price: number;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Tour.name,
                autopopulate: true,
            }
        ]
    })
    tourId: Tour[];

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Location.name,
                autopopulate: true,
            }
        ]
    })
    locationId: Location[];

    @Prop({
        type: [
            {
                type: mongoose.SchemaTypes.ObjectId,
                ref: Files.name,
                autopopulate: true,
            }
        ]
    })
    images: Files[];
}

export const GiftSchema = SchemaFactory.createForClass(Gift);
GiftSchema.index({ tourId: -1 })
export const GiftSchemaFactory = (
) => {
    const main_schema = GiftSchema;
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
