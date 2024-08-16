import { BaseEntity } from '@modules/shared/base/base.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';

export type SettingDocument = mongoose.HydratedDocument<Setting>;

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
export class Setting extends BaseEntity {
    @Prop({
        type: mongoose.SchemaTypes.Mixed,
        required: true
    })
    data: Record<string, any>[];

    @Prop({
        type: String,
        unique: true,
        required: true
    })
    key: string;
}

export const SettingSchema = SchemaFactory.createForClass(Setting);
SettingSchema.index({ key: -1 })
export const SettingSchemaFactory = (
) => {
    const main_schema = SettingSchema;
    return main_schema;
}
