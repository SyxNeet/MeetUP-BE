import { BaseEntity } from '@modules/shared/base/base.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from './user.entity';

export type ImageDocument = HydratedDocument<Image>;

@Schema({ timestamps: true })
export class Image extends BaseEntity{
    @Prop()
    url: string;

    @Prop()
    slug: string;

    @Prop()
    type: string;

    @Prop()
    alt: string;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    author: User;
}

export const ImageSchema = SchemaFactory.createForClass(Image);
