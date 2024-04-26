import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Image } from './images.schema';
import { Lang } from './lang.schame';
import { TourHighlight } from '../modules/tours/entities/tour.highlight.schema';
import { User } from '@modules/users/entities/user.entity';

export type TravelTypeDocument = HydratedDocument<TravelType>;

@Schema({ timestamps: true })
export class TravelType {
    @Prop()
    name: string;

    @Prop()
    slug: string;

    @Prop()
    content: string;

    @Prop()
    description: string;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    author: User;
}

export const TravelTypeSchema = SchemaFactory.createForClass(TravelType);
