import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from './user.entity';
import { Transform, Type } from 'class-transformer';
import { EStatus } from '../enums/status.enum';
import { BaseEntity } from '../base/base.entity';
import { Tour } from '@modules/shared/entities/tour.entity';

export type RecentlViewedDocument = HydratedDocument<RecentlViewed>;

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
export class RecentlViewed extends BaseEntity {
    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Tour.name,
        autopopulate: true,
    })
    @Type(() => Tour)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    tourId: Tour;

    @Prop({
        type: Number,
    })
    timestamp: number;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    @Type(() => User)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    userId: User;
}

export const RecentlViewedSchema = SchemaFactory.createForClass(RecentlViewed);
RecentlViewedSchema.index({ userId: -1 })
export const RecentlViewedSchemaFactory = (
) => {
    const main_schema = RecentlViewedSchema;
    return main_schema;
} 