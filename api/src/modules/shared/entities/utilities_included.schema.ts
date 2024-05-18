import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Image } from './images.schema';
import { Lang } from '../../langs/entities/lang.entity';
import { TourHighlight } from '../../tour-higlights/entities/tour.highlight.entity';
import { User } from '@modules/users/entities/user.entity';

export type UtilitiesIncludedDocument = HydratedDocument<UtilitiesIncluded>;

@Schema({ timestamps: true })
export class UtilitiesIncluded {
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

export const UtilitiesIncludedSchema = SchemaFactory.createForClass(UtilitiesIncluded);
