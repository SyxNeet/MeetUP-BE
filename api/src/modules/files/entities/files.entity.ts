import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Topic } from '@modules/topics/entities/topic.entity';
import { User } from '@modules/users/entities/user.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { NextFunction } from 'express';
import * as mongoose from 'mongoose';
import { Storage } from './storage.entity';

export type FilesDocument = mongoose.HydratedDocument<Files>;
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
export class Files extends BaseEntity {
    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Storage.name,
        required: true,
        autopopulate: true,
    })
    storage: IdMongodb;

    @Prop({ required: true, type: mongoose.SchemaTypes.Mixed })
    path: any;

    @Prop({ type: mongoose.SchemaTypes.Mixed })
    info: any;

    @Prop({ required: true, type: mongoose.SchemaTypes.Mixed })
    type: string;

    @Prop({ type: mongoose.SchemaTypes.Mixed })
    size: number;

    @Prop({ type: mongoose.SchemaTypes.Mixed })
    name: string;

    @Prop()
    alt: string;
}

export const FilesSchema = SchemaFactory.createForClass(Files);
export const FilesSchemaFactory = (
) => {
    const main_schema = FilesSchema;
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