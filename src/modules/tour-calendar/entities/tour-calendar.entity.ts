import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { NextFunction } from 'express';
import mongoose, { HydratedDocument } from 'mongoose';

export type TourCalendarDocument = HydratedDocument<TourCalendar>;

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
export class TourCalendar extends BaseEntity {
    @Prop({
        required: true,
    })
    day: string;

    @Prop({
        required: true,
    })
    type: string;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        // autopopulate: true,
        ref: 'Tour',
    })
    tourId: IdMongodb;
}

export const TourCalendarSchema = SchemaFactory.createForClass(TourCalendar);
TourCalendarSchema.index({ tourId: -1 });
TourCalendarSchema.index({ tourId: -1, day: -1, type: -1 }, { unique: true });
export const TourCalendarSchemaFactory = () => {
    const main_schema = TourCalendarSchema;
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