import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Image } from '../../../schemas/images.schema';
import { Lang } from '../../../schemas/lang.schame';
import { TourHighlight } from './tour.highlight.schema';
import { User } from '@modules/users/entities/user.entity';

export type TourScheduleDocument = HydratedDocument<TourSchedule>;

@Schema({ timestamps: true })
export class TourSchedule {
    @Prop()
    name: string;

    @Prop()
    slug: string;

    @Prop()
    content: string;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Image.name,
            }
        ]
    })
    images: Image[];

    @Prop()
    accommodation: string;

    @Prop()
    transport: string[];

    @Prop()
    activities: string[];

    @Prop()
    description: string;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    author: User;
}

export const TourScheduleSchema = SchemaFactory.createForClass(TourSchedule);
