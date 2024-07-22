import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { EStatus } from '@modules/shared/enums/status.enum';
import { TravelType } from '@modules/travel-type/entities/travel.type.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { NextFunction } from 'express';
import * as mongoose from 'mongoose';
import { IdMongodb } from '../types/common.type';
import { Gift } from './gift.entity';
import { Transform, Type } from 'class-transformer';
import { User } from './user.entity';
import { SchemaTypes } from 'mongoose';

export type TransactionDocument = mongoose.HydratedDocument<Transaction>;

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
export class Transaction extends BaseEntity {
    @Prop({
        type: String,
        required: true
    })
    vpc_OrderInfo: string;

    @Prop({
        type: String,
        required: true
    })
    type: string

    @Prop({
        type: SchemaTypes.Mixed,
    })
    data: Record<string, any>
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);
TransactionSchema.index({ vpc_OrderInfo: -1 })
export const TransactionSchemaFactory = (
) => {
    const main_schema = TransactionSchema;
    main_schema.pre('findOneAndDelete', async function (next: NextFunction) {
        // OTHER USEFUL METHOD: getOptions, getPopulatedPaths, getQuery = getFilter, getUpdate
        const user = await this.model.findOne(this.getFilter());

        return next();
    });

    return main_schema;
}
