import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { HydratedDocument } from 'mongoose';
import { Lang } from './lang.schame';
import { User } from '@modules/users/entities/user.entity';

export type ImageDocument = HydratedDocument<Image>;

@Schema({ timestamps: true })
export class Image {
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
