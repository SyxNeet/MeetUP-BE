import { Tour } from '@modules/shared/entities/tour.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform, Type } from 'class-transformer';
import mongoose, { HydratedDocument, SchemaTypes } from 'mongoose';
import { BaseEntity } from '../base/base.entity';
import { Lang } from '@modules/langs/entities/lang.entity';

export type TourContentDocument = HydratedDocument<TourContent>;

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
export class TourContent extends BaseEntity {
    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Tour.name,
        autopopulate: true,
    })
    @Type(() => Tour)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    tourId: Tour;

    @Prop({
        type: String,
        ref: Lang.name,
        localField: '_id',
        foreignField: 'name',
        required: true
    })
    lang: string;

    @Prop()
    name: string;

    @Prop()
    description: string;

    @Prop()
    content: string;

    @Prop()
    keysearch: string;

    @Prop()
    keyword: string[];

    @Prop()
    highlight: string[];

    @Prop({
        type: SchemaTypes.Mixed,
        required: true
    })
    QandA: Record<string, any>[];

    @Prop()
    exclusionUtility_input: string[];

    @Prop()
    utilitiesIncluded_input: string[];
}

export const TourContentSchema = SchemaFactory.createForClass(TourContent);
TourContentSchema.index({ tourId: -1, lang: -1 }, { unique: true })
export const TourContentSchemaFactory = (
) => {
    const main_schema = TourContentSchema;
    return main_schema;
} 