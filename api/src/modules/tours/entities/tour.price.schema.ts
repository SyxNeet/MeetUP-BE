import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Image } from '../../../schemas/images.schema';
import { Lang } from '../../../schemas/lang.schame';
import { TourHighlight } from './tour.highlight.schema';
import { User } from '@modules/users/entities/user.entity';

export type TourPriceDocument = HydratedDocument<TourPrice>;

@Schema({ timestamps: true })
export class TourPrice {
    @Prop()
    name: string;

    @Prop()
    slug: string;

    @Prop()
    price: string;

    @Prop()
    description: string;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    author: User;
}

export const TourPriceSchema = SchemaFactory.createForClass(TourPrice);
