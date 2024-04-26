import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { HydratedDocument } from 'mongoose';
import { Lang } from '../../../schemas/lang.schame';
import { Image } from '../../../schemas/images.schema';
import { User } from '@modules/users/entities/user.entity';

export type TourHighlightDocument = HydratedDocument<TourHighlight>;

@Schema({ timestamps: true })
export class TourHighlight {
    @Prop()
    name: string;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: User.name,
            }
        ]
    })
    lang: Lang[];

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    author: User;
}

export const TourHighlightSchema = SchemaFactory.createForClass(TourHighlight);
