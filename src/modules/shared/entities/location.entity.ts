import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { EStatus } from '@modules/shared/enums/status.enum';
import { TravelType } from '@modules/travel-type/entities/travel.type.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { NextFunction } from 'express';
import * as mongoose from 'mongoose';
import { IdMongodb } from '../types/common.type';
import { Gift } from './gift.entity';

export type LocationDocument = mongoose.HydratedDocument<Location>;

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
export class Location extends BaseEntity {
    @Prop({
        type: mongoose.SchemaTypes.Mixed,
        required: true
    })
    content: Record<string, any>;

    @Prop({
        type: mongoose.SchemaTypes.ObjectId,
        ref: Files.name,
        autopopulate: true,
    })
    images: Files;

    @Prop({
        type: [
            {
                type: mongoose.SchemaTypes.ObjectId,
                ref: TravelType.name,
                autopopulate: true,
            }
        ]
    })
    travelTypeList: TravelType[];

    @Prop({
        type: mongoose.SchemaTypes.Mixed
    })
    location: any;

    @Prop({
        type: mongoose.SchemaTypes.Mixed
    })
    map: any;

    @Prop({
        type: mongoose.SchemaTypes.Mixed
    })
    special: any;

    @Prop({
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Gift",
    })
    gift: IdMongodb;

    @Prop({
        type: String,
        enum: EStatus,
        default: EStatus.approved,
    })
    is_active: EStatus;

}

export const LocationSchema = SchemaFactory.createForClass(Location);
LocationSchema.index({ location: "2dsphere" })
export const LocationSchemaFactory = (
) => {
    const main_schema = LocationSchema;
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
