import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { NextFunction } from 'express';
import * as mongoose from 'mongoose';
import { Location } from './location.entity';
import { Tour } from '@modules/shared/entities/tour.entity';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
import { Transform, Type } from 'class-transformer';

export type WifiDocument = mongoose.HydratedDocument<Wifi>;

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
export class Wifi extends BaseEntity {
    @Prop({
        type: String,
        required: true
    })
    name: string;

    @Prop({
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
}

export const WifiSchema = SchemaFactory.createForClass(Wifi);
WifiSchema.index({ name: -1 }, { unique: true })
export const WifiSchemaFactory = (
) => {
    const main_schema = WifiSchema;
    return main_schema;
}
