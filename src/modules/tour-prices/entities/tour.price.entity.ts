import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, SchemaTypes } from 'mongoose';
import { Image } from '../../shared/entities/images.schema';
import { Lang } from '../../langs/entities/lang.entity';
import { TourHighlight } from '../../tour-higlights/entities/tour.highlight.entity';
import { User } from '@modules/users/entities/user.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { Transform, Type } from 'class-transformer';
import { IdMongodb } from '@modules/shared/types/common.type';
import { NextFunction } from 'express';

export type TourPriceDocument = HydratedDocument<TourPrice>;

class ContentEntity {
    @Prop({
        required: true,
        type: String
    })
    name: string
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
export class TourPrice extends BaseEntity {
    @Prop({
        type: SchemaTypes.Mixed,
        required: true
    })
    content: Record<string, ContentEntity>;

    @Prop({
        required: true,
        default: 0
    })
    price: number;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        // autopopulate: true,
        ref: 'Tour',
    })
    tourId: IdMongodb;

    @Prop({
        type: SchemaTypes.Mixed,
    })
    children: any;

    // @Prop({
    //     required: true,
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: User.name,
    // })
    // @Type(() => User)
    // @Transform(
    //     (value) => value.obj.id,
    //     { toClassOnly: true },
    // )
    // author: IdMongodb;
}

export const TourPriceSchema = SchemaFactory.createForClass(TourPrice);
TourPriceSchema.index({ tourId: -1 });
export const TourPriceSchemaFactory = (
) => {
    const tour_schema = TourPriceSchema;
    tour_schema.pre('findOneAndDelete', async function (next: NextFunction) {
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
    return tour_schema;
}