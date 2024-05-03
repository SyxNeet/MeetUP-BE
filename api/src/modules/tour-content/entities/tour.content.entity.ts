import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { HydratedDocument } from 'mongoose';
import { Lang } from '../../shared/entities/lang.entity';
import { Tour } from '../../tours/entities/tour.entity';
import { User } from '@modules/users/entities/user.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Transform, Type } from 'class-transformer';
import { NextFunction } from 'express';

export type TourContentDocument = HydratedDocument<TourContent>;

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
export class TourContent extends BaseEntity {
    @Prop({
        required: true
    })
    name: string;

    @Prop()
    description: string;

    @Prop()
    content: string;

    @Prop({
        type: String,
        ref: Lang.name,
        localField: '_id',
        foreignField: 'name',
        required: true
    })
    lang: string;

    @Prop()
    highlight: string[];

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Tour.name,
        required: true
    })
    tourId: IdMongodb;
}

export const TourContentSchema = SchemaFactory.createForClass(TourContent);
TourContentSchema.index({ tourId: -1, lang: -1 }, { unique: true });
export const TourContentSchemaFactory = (
) => {
    const tour_schema = TourContentSchema;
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