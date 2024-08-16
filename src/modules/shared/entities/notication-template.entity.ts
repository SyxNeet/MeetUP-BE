import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from './user.entity';
import { Transform, Type } from 'class-transformer';
import { EStatus } from '../enums/status.enum';
import { BaseEntity } from '../base/base.entity';
import { Files } from '@modules/files/entities/files.entity';

export type NoticationTemplateDocument = HydratedDocument<NoticationTemplate>;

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
export class NoticationTemplate extends BaseEntity {
    @Prop({
        type: mongoose.Schema.Types.Mixed
    })
    content: Record<string, any>;

    @Prop({
        type: String,
        required: true
    })
    name: String;

    @Prop({
        type: String,
        required: true
    })
    description: String;

    @Prop({
        type: Date,
        required: true
    })
    timeSend: Date;

    @Prop({
        type: Boolean,
        default: true,
        required: true
    })
    is_full: boolean;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Files.name,
        autopopulate: true,
    })
    images: Files;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Files.name,
                autopopulate: true,
            }
        ]
    })
    userId: User[];

    @Prop({
        type: String,
        enum: EStatus,
        default: EStatus.sendcreate,
    })
    is_status: EStatus;

    @Prop({
        type: Boolean,
        default: true,
        required: true
    })
    is_now: boolean;
}

export const NoticationTemplateSchema = SchemaFactory.createForClass(NoticationTemplate);
export const NoticationTemplateSchemaFactory = (
) => {
    const main_schema = NoticationTemplateSchema;
    return main_schema;
} 