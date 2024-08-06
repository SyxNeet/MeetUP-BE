import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { BaseEntity } from '../base/base.entity';
import { EStatus } from '../enums/status.enum';

export type EmailTemplateDocument = HydratedDocument<EmailTemplate>;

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
export class EmailTemplate extends BaseEntity {
    @Prop({
        type: String,
        required: true
    })
    name: String;

    @Prop({
        type: String,
        required: true
    })
    key: String;

    @Prop({
        type: String,
        required: true
    })
    content: String;

    @Prop({
        type: String,
        enum: EStatus,
        default: EStatus.approved,
    })
    is_status: EStatus;
}

export const EmailTemplateSchema = SchemaFactory.createForClass(EmailTemplate);
export const EmailTemplateSchemaFactory = (
) => {
    const main_schema = EmailTemplateSchema;
    return main_schema;
} 