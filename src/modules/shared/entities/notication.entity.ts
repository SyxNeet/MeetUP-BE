import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from './user.entity';
import { Transform, Type } from 'class-transformer';
import { EStatus } from '../enums/status.enum';
import { BaseEntity } from '../base/base.entity';

export type NoticationDocument = HydratedDocument<Notication>;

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
export class Notication extends BaseEntity {
    @Prop({
        type: mongoose.Schema.Types.Mixed
    })
    data: Record<string, any>;

    @Prop({
        type: String
    })
    title: String;

    @Prop({
        type: String
    })
    content: String;

    @Prop({
        type: String
    })
    type: String;

    @Prop({
        type: Boolean,
        default: false,
    })
    is_read: boolean;

    @Prop({
        type: String,
        enum: EStatus,
        default: EStatus.sendcreate,
    })
    is_status: EStatus;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    @Type(() => User)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    userId: string;
}

export const NoticationSchema = SchemaFactory.createForClass(Notication);
NoticationSchema.index({ userId: -1 })
export const NoticationSchemaFactory = (
) => {
    const main_schema = NoticationSchema;
    return main_schema;
} 