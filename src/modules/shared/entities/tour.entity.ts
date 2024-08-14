import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Exclude, Transform, Type } from 'class-transformer';
import { NextFunction } from 'express';
import mongoose, { HydratedDocument, SchemaTypes } from 'mongoose';
import { Lang } from '../../langs/entities/lang.entity';
import { TourType } from '../../tour-type/entities/tour.type.entity';
import { TravelType } from '../../travel-type/entities/travel.type.entity';
import { User } from '@modules/shared/entities/user.entity';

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

    @Prop({
        type: SchemaTypes.Mixed,
    })
    location_go: any[];

    @Prop({
        type: SchemaTypes.Mixed,
    })
    destination: any;

    @Prop()
    max_client: number;

    @Prop()
    min_client: number;

    @Prop()
    numberOfDays: number;

    @Prop()
    numberOfNights: number;

    @Prop()
    sale_price: number;

    @Prop()
    price: number;

    @Prop()
    regular_price: string;

    // @Prop({
    //     type: [
    //         {
    //             type: String,
    //             ref: Lang.name,
    //             localField: 'lang',
    //             foreignField: 'slug',
    //             autopopulate: true,
    //         }
    //     ]
    // })
    // @Type(() => Lang)
    @Prop()
    @Exclude()
    lang: string[];

    @Type(() => Lang)
    langs: string[];

    @Prop()
    accept_cancel: boolean;

    @Prop()
    cancel_before_day: number;

    @Prop()
    video: string;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Files.name,
                autopopulate: true,
            }
        ]
    })
    shortVideo: Files[];

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Files.name,
                autopopulate: true,
            }
        ]
    })
    images: Files[];

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: TourType.name,
        autopopulate: true,
    })
    type: TourType

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: TravelType.name,
                autopopulate: true,
            }
        ]
    })
    @Type(() => TravelType)
    travel_type: TravelType[]

    @Prop()
    utilitiesIncluded: string[];

    @Prop()
    exclusionUtility: string[];

    // @Prop()
    // utilitiesIncluded_input: string[];

    // @Prop()
    // exclusionUtility_input: string[];

    // @Prop({
    //     type: String,
    //     enum: EStatus,
    //     default: EStatus.approved,
    // })
    // is_active: EStatus;

    @Prop({
        type: Boolean,
        default: true,
        required: true
    })
    is_active: boolean;

    // @Prop({
    //     type: [
    //         {
    //             type: mongoose.Schema.Types.ObjectId,
    //             ref: TourPrice.name,
    //             autopopulate: true,
    //         }
    //     ]
    // })
    // // @Prop({
    // //     type: [
    // //         {
    // //             type: TourPriceSchema,
    // //         },
    // //     ],
    // // })
    // // @Type(() => TourPrice)
    // price: TourPrice[];

    // @Prop({
    //     type: [
    //         {
    //             type: mongoose.Schema.Types.ObjectId,
    //             ref: TourSchedule.name,
    //             autopopulate: true,
    //         }
    //     ]
    // })
    // // @Prop({
    // //     type: [
    // //         {
    // //             type: TourScheduleSchema,
    // //         },
    // //     ],
    // // })
    // // @Type(() => TourSchedule)
    // schedule: TourSchedule[]

    // @Prop({
    //     type: [
    //         {
    //             type: mongoose.Schema.Types.ObjectId,
    //             ref: Image.name,
    //             autopopulate: true,
    //         }
    //     ]
    // })
    // // @Prop({
    // //     type: [
    // //         {
    // //             type: TourHighlightSchema,
    // //         },
    // //     ],
    // // })
    // // @Type(() => TourHighlight)
    // highlight: TourHighlight[];

    @Prop({
        type: SchemaTypes.Mixed,
        required: true
    })
    content: Record<string, any>;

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
    author: User;

    @Prop({
        required: true,
        type: mongoose.Schema.Types.ObjectId,
        ref: Vendor.name,
        autopopulate: true,
    })
    @Type(() => Vendor)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    vendorId: Vendor;

    @Prop()
    startDayRelay: string[]

    @Prop()
    video_url: string

    @Prop({
        type: SchemaTypes.Mixed,
        required: true
    })
    google_map_url: Record<string, any>;

    @Prop()
    trip_advisor_url: string

    @Prop({
        type: Number,
        default: 0
    })
    commission_firstdeal: number

    @Prop({
        type: Number,
        default: 0
    })
    commission: number

    @Prop({
        default: 4.9,
        type: Number
    })
    rate: number

    @Prop({
        default: 0,
        type: Number
    })
    countReview: number

    @Prop()
    extra_service: object[]

    @Prop({
        type: SchemaTypes.Mixed,
    })
    trip_advisor_data: Record<string, any>;

    @Prop({
        type: Boolean,
    })
    status: boolean

    @Prop({
        type: Boolean,
        default: false
    })
    is_hot: boolean

    @Prop()
    widget_url: string
}

export const TourSchema = SchemaFactory.createForClass(Tour);
TourSchema.virtual('langs', {
    ref: Lang.name,
    localField: 'lang',
    foreignField: 'slug',
    autopopulate: true,
});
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