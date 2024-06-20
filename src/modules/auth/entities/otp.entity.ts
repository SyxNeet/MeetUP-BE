import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Tour } from '@modules/tours/entities/tour.entity';
import { User } from '@modules/users/entities/user.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform, Type } from 'class-transformer';
import * as mongoose from 'mongoose';

export type OtpDocument = mongoose.HydratedDocument<Otp>;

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
export class Otp extends BaseEntity {
    @Prop({
        required: true,
    })
    phone: string;

    @Prop({
        required: true,
    })
    otp: string;

    @Prop({
        required: true,
    })
    day: string;

    @Prop({
        required: true,
        type: Boolean
    })
    status: boolean;
}

export const OtpSchema = SchemaFactory.createForClass(Otp);
OtpSchema.index({ phone: -1, day: -1 })
OtpSchema.index({ phone: -1 })
