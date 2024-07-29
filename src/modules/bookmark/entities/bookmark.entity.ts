import { BaseEntity } from '@modules/shared/base/base.entity';
import { User } from '@modules/shared/entities/user.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Tour } from '@modules/shared/entities/tour.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform, Type } from 'class-transformer';
import * as mongoose from 'mongoose';

export type BookmarkDocument = mongoose.HydratedDocument<Bookmark>;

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
export class Bookmark extends BaseEntity {
    @Prop({
        required: true,
        type: mongoose.SchemaTypes.ObjectId,
        ref: Tour.name,
        autopopulate: true,
    })
    product_id: IdMongodb;

    @Prop({
        required: true,
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    @Type(() => User)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    customer_id: IdMongodb;
}

export const BookmarkSchema = SchemaFactory.createForClass(Bookmark);
BookmarkSchema.index({ product_id: -1, customer_id: -1 }, { unique: true })
BookmarkSchema.index({ customer_id: -1 })
