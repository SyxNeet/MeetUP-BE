import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Image } from '../../shared/entities/images.schema';
import { Lang } from '../../langs/entities/lang.entity';
import { TourHighlight } from '../../tour-higlights/entities/tour.highlight.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { Transform, Type } from 'class-transformer';
import { IdMongodb } from '@modules/shared/types/common.type';
import { NextFunction } from 'express';
import { Files } from '@modules/files/entities/files.entity';
import { User } from '@modules/shared/entities/user.entity';
import { boolean } from 'joi';

export type TravelTypeDocument = HydratedDocument<TravelType>;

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
export class TravelType extends BaseEntity {
    @Prop()
    name: string;

    @Prop()
    slug: string;

    @Prop()
    content: string;

    @Prop()
    description: string;

    @Prop({
        type: Boolean,
        default: true
    })
    is_discount: boolean;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Files.name,
        autopopulate: true,
    })
    images: Files;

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
    author: IdMongodb;
}

export const TravelTypeSchema = SchemaFactory.createForClass(TravelType);
export const TravelTypeSchemaFactory = (
) => {
    const main_schema = TravelTypeSchema;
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