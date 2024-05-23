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
import { Tour } from '@modules/tours/entities/tour.entity';

export type TourWeatherDocument = HydratedDocument<TourWeather>;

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
export class TourWeather extends BaseEntity {
    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        // autopopulate: true,
        ref: Tour.name,
    })
    tourId: IdMongodb;

    @Prop()
    temperature: string;

    @Prop()
    min: string;

    @Prop()
    max: string;

    @Prop({
        type: SchemaTypes.Mixed,
    })
    temp: Record<string, any>;

    @Prop({
        type: SchemaTypes.Mixed,
    })
    feels_like: Record<string, any>;

    @Prop()
    main: string;

    @Prop()
    description: string;

    @Prop()
    day: string;

    @Prop()
    time: number;

    @Prop()
    icon: string; 
}

export const TourWeatherSchema = SchemaFactory.createForClass(TourWeather);
TourWeatherSchema.index({ tourId: -1 });
export const TourWeatherSchemaFactory = (
) => {
    const tour_schema = TourWeatherSchema;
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