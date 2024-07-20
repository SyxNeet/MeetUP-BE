import { Files } from '@modules/files/entities/files.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { NextFunction } from 'express';
import * as mongoose from 'mongoose';
import { Location } from './location.entity';
import { User } from './user.entity';

export type HistorySearchDocument = mongoose.HydratedDocument<HistorySearch>;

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
export class HistorySearch extends BaseEntity {
    @Prop({
        type: String,
        required: true
    })
    searchText: string;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: User.name,
    })
    userId: IdMongodb;
}

export const HistorySearchSchema = SchemaFactory.createForClass(HistorySearch);
HistorySearchSchema.index({ userId: -1 })
export const HistorySearchSchemaFactory = (
) => {
    const main_schema = HistorySearchSchema;
    main_schema.pre('findOneAndDelete', async function (next: NextFunction) {
        // OTHER USEFUL METHOD: getOptions, getPopulatedPaths, getQuery = getFilter, getUpdate
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
}
