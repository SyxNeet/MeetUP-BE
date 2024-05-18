import { BaseEntity } from '@modules/shared/base/base.entity';
import { User } from '@modules/users/entities/user.entity';
import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { Transform, Type } from 'class-transformer';
import { NextFunction } from 'express';
import mongoose, { HydratedDocument, SchemaTypes } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Image } from '../../shared/entities/images.schema';
import { Tour } from '@modules/tours/entities/tour.entity';
import { Lang } from '@modules/langs/entities/lang.entity';

export type TourScheduleDocument = HydratedDocument<TourSchedule>;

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
export class TourSchedule extends BaseEntity {
    @Prop({
        type: SchemaTypes.Mixed,
        required: true
    })
    content: Record<string, any>;

    @Prop()
    slug: string;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Image.name,
                autopopulate: true,
            }
        ]
    })
    images: string[];

    // @Prop()
    // accommodation: string;

    @Prop()
    transport: string[];

    @Prop({ type: mongoose.Schema.Types.Mixed })
    hotel: string | object;

    // @Prop()
    // activities: string[];

    // @Prop()
    // description: string;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tour',
        // autopopulate: true,
    })
    tourId: IdMongodb;
}

export const TourScheduleSchema = SchemaFactory.createForClass(TourSchedule);
TourScheduleSchema.index({ tourId: -1 });

export const TourScheduleSchemaFactory = (
) => {
    const tour_schema = TourScheduleSchema;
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