import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { HydratedDocument } from 'mongoose';
import { Lang } from '../../shared/entities/lang.entity';
import { Image } from '../../shared/entities/images.schema';
import { User } from '@modules/users/entities/user.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { Transform, Type } from 'class-transformer';
import { IdMongodb } from '@modules/shared/types/common.type';
import { NextFunction } from 'express';

export type TourHighlightDocument = HydratedDocument<TourHighlight>;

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
export class TourHighlight extends BaseEntity {
    @Prop()
    name: string;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: User.name,
            }
        ]
    })
    lang: Lang[];

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        // autopopulate: true,
        ref: 'Tour',
    })
    tourId: IdMongodb;
}

export const TourHighlightSchema = SchemaFactory.createForClass(TourHighlight);
TourHighlightSchema.index({ tourId: -1, lang : -1 });
export const TourHighlightSchemaFactory = (
) => {
    const tour_schema = TourHighlightSchema;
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