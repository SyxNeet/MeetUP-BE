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
import { Category } from './categories.entity';
import { Location } from './location.entity';

export type NewDocument = HydratedDocument<New>;

class TotalPrice {
    @Prop({
        required: true,
        default: 0,
        type: Number
    })
    total: number;

    @Prop({
        default: 0,
        type: Number
    })
    total_cost: number;

    @Prop({
        default: 0,
        type: Number
    })
    total_convert_vn: number;

    @Prop({
        required: true,
        default: 0,
        type: Number
    })
    discount: number;
}

class LineItem {
    @Prop({
        required: true,
        type: String
    })
    type: string;

    @Prop({
        required: true,
        type: SchemaTypes.ObjectId
    })
    item_id: string;
}

class ExtensionLineItem {
    @Prop({
        required: true,
        type: String
    })
    type: string;

    @Prop({
        required: true,
        type: SchemaTypes.ObjectId
    })
    item_id: string;
}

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
export class New extends BaseEntity {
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
        type: Date,
    })
    timeStart: Date;

    @Prop({
        type: Date,
    })
    timeEnd: Date;

    @Prop({
        type: Boolean,
        default: true,
        required: true
    })
    isFullDay: boolean;

    @Prop({
        type: Boolean,
        default: true,
        required: true
    })
    is_active: boolean;

    @Prop({
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: Location.name,
                autopopulate: true,
            }
        ]
    })
    locationId: Location[];

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Category.name,
        autopopulate: true,
    })
    categoryId: Category;
}

export const NewSchema = SchemaFactory.createForClass(New);
NewSchema.index({ localtionId: -1 });
NewSchema.index({ categoryId: -1 });
export const NewSchemaFactory = (
) => {
    const main_schema = NewSchema;
    return main_schema;
}