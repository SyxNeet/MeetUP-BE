import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Topic } from '@modules/topics/entities/topic.entity';
import { User } from '@modules/users/entities/user.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';

export type StorageDocument = mongoose.HydratedDocument<Storage>;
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
export class Storage extends BaseEntity {
    @Prop({ required: true })
    domain: string;

    @Prop({ required: true })
    tyle: string;

    @Prop({ required: true, type: mongoose.SchemaTypes.Mixed })
    config: any;
}

export const StorageSchema = SchemaFactory.createForClass(Storage);
