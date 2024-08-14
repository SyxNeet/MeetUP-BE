import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from './user.entity';
import { Transform, Type } from 'class-transformer';
import { EStatus } from '../enums/status.enum';
import { BaseEntity } from '../base/base.entity';
import { Files } from '@modules/files/entities/files.entity';
import { NoticationTemplate } from './notication-template.entity';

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
    title: string;

    @Prop({
        type: String
    })
    content: string;

    @Prop({
        type: String
    })
    type: string;

    @Prop({
        type: Boolean,
        default: false,
    })
    is_read: boolean;

    @Prop({
        type: Boolean,
        default: false,
    })
    is_status: boolean;


    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Files.name,
        autopopulate: true,
    })
    images: Files;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
        autopopulate: true,
    })
    @Type(() => User)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    userId: User;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: NoticationTemplate.name,
        autopopulate: true,
    })
    @Type(() => NoticationTemplate)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    templateId: NoticationTemplate;
}

export const NoticationSchema = SchemaFactory.createForClass(Notication);
NoticationSchema.index({ userId: -1 })
export const NoticationSchemaFactory = (
) => {
    const main_schema = NoticationSchema;
    return main_schema;
} 