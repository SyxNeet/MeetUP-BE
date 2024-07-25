import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, SchemaTypes } from 'mongoose';
import { Image } from '../../shared/entities/images.schema';
import { Lang } from '../../langs/entities/lang.entity';
import { TourHighlight } from '../../tour-higlights/entities/tour.highlight.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { Transform, Type } from 'class-transformer';
import { IdMongodb } from '@modules/shared/types/common.type';
import { NextFunction } from 'express';
import { User } from '@modules/shared/entities/user.entity';
import { Files } from '@modules/files/entities/files.entity';

export type CategoryDocument = HydratedDocument<Category>;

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
export class Category extends BaseEntity {
    @Prop({
        type: SchemaTypes.Mixed,
        required: true
    })
    content: Record<string, any>;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Files.name,
        autopopulate: true,
    })
    images: Files;

    @Prop({
        type: Boolean,
        default: true,
        required: true
    })
    is_active: boolean;
}

export const CategorySchema = SchemaFactory.createForClass(Category);
export const CategorySchemaFactory = (
) => {
    const main_schema = CategorySchema;
    return main_schema;
}