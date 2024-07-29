import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, SchemaTypes } from 'mongoose';
import { Image } from '../../shared/entities/images.schema';
import { Lang } from '../../langs/entities/lang.entity';
import { TourHighlight } from '../../tour-higlights/entities/tour.highlight.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { Transform, Type } from 'class-transformer';
import { IdMongodb } from '@modules/shared/types/common.type';
import { NextFunction } from 'express';
import { Tour } from '@modules/shared/entities/tour.entity';
import { User } from '@modules/shared/entities/user.entity';

export type TourReviewDocument = HydratedDocument<TourReview>;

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
export class TourReview extends BaseEntity {
    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        // autopopulate: true,
        ref: Tour.name,
    })
    tourId: IdMongodb;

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
    userId: IdMongodb;

    @Prop()
    name: string;

    @Prop()
    description: string;

    @Prop()
    rate: number;

    @Prop()
    tour_guide: number;

    @Prop()
    food: number;

    @Prop()
    accommodation: number;

    @Prop()
    activities: number;
}

export const TourReviewSchema = SchemaFactory.createForClass(TourReview);
TourReviewSchema.index({ tourId: -1 });
export const TourReviewSchemaFactory = (
) => {
    const tour_schema = TourReviewSchema;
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