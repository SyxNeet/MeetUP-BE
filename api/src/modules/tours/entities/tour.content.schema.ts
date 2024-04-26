import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { HydratedDocument } from 'mongoose';
import { Lang } from '../../../schemas/lang.schame';

export type TourContentDocument = HydratedDocument<TourContent>;

@Schema({ timestamps: true })
export class TourContent {
    @Prop()
    name: string;

    @Prop()
    description: string;

    @Prop()
    content: string;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Lang.name,
    })
    lang: Lang;
}

export const TourContentSchema = SchemaFactory.createForClass(TourContent);
