import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Model } from 'mongoose';
import { Image } from '../../../schemas/images.schema';
import { Lang } from '../../../schemas/lang.schame';
import { TourHighlight } from './tour.highlight.schema';
import { TourType } from '../../tour-type/entities/tour.type.entity';
import { TravelType } from '../../../schemas/travel.type.schema';
import { TourPrice } from './tour.price.schema';
import { TourSchedule } from './tour.schedule.schema';
import { NextFunction } from 'express';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { User } from '@modules/users/entities/user.entity';

export type TourDocument = HydratedDocument<Tour>;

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
export class Tour extends BaseEntity {
    @Prop()
    slug: string;

    @Prop()
    location_go: string;

    @Prop()
    destination: string;

    @Prop()
    max_client: number;

    @Prop()
    min_client: number;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Lang.name,
            }
        ]
    })
    lang: Lang[];

    @Prop()
    accept_cancel: Boolean;

    @Prop()
    cancel_before_day: Number;

    @Prop()
    video: String;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Image.name,
            }
        ]

    })
    images: Image[];

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: TourType.name,
    })
    type: TourType

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: TravelType.name,
    })
    travel_type: TravelType

    @Prop()
    utilitiesIncluded: String[];

    @Prop()
    exclusionUtility: String[];

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: TourPrice.name,
            }
        ]
    })
    price: TourPrice[];

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: TourSchedule.name,
            }
        ]
    })
    schedule: TourSchedule[]

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Image.name,
            }
        ]

    })
    highlight: TourHighlight[];

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    author: User;
}

export const TourSchema = SchemaFactory.createForClass(Tour);
export const TourSchemaFactory = (
) => {
    const tour_schema = TourSchema;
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