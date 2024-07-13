import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Image } from './images.schema';
import { Lang } from '../../langs/entities/lang.entity';
import { TourHighlight } from '../../tour-higlights/entities/tour.highlight.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { Transform, Type } from 'class-transformer';
import { IdMongodb } from '@modules/shared/types/common.type';
import { NextFunction } from 'express';
import { User } from '@modules/shared/entities/user.entity';

export type FirebaseTokenDocument = HydratedDocument<FirebaseToken>;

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
export class FirebaseToken extends BaseEntity {
    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
        // autopopulate: true,
    })
    userId: IdMongodb;

    @Prop({
        type: Number,
    })
    timestamp: number;

    @Prop({
        type: String,
    })
    token: string;
}

export const FirebaseTokenSchema = SchemaFactory.createForClass(FirebaseToken);
FirebaseTokenSchema.index({ userId: -1 })
export const FirebaseTokenSchemaFactory = (
) => {
    const main_schema = FirebaseTokenSchema;
    return main_schema;
} 