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

export type WalletDocument = mongoose.HydratedDocument<Wallet>;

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
export class Wallet extends BaseEntity {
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
    userId: IdMongodb;

    @Prop({
        type: String,
        required: true
    })
    type: string

    @Prop({
        type: String,
        required: true
    })
    vpc_TokenNum: string

    @Prop({
        type: String,
        required: true
    })
    vpc_TokenExp: string

    @Prop({
        type: String,
    })
    vpc_Card: string

    @Prop({
        type: String,
    })
    vpc_CardUid: string

    @Prop({
        type: String,
    })
    vpc_CardNum: string

    @Prop({
        type: String,
    })
    vpc_ItaBank: string
    
    @Prop({
        type: SchemaTypes.Mixed,
    })
    data: Record<string, any>

    @Prop({
        type: String,
        default: "success",
        required: true
    })
    status: string

    @Prop({
        type: String,
    })
    messager: string
}

export const WalletSchema = SchemaFactory.createForClass(Wallet);
WalletSchema.index({ userId: -1 })
export const WalletSchemaFactory = (
) => {
    const main_schema = WalletSchema;
    main_schema.pre('findOneAndDelete', async function (next: NextFunction) {
        // OTHER USEFUL METHOD: getOptions, getPopulatedPaths, getQuery = getFilter, getUpdate
        const user = await this.model.findOne(this.getFilter());

        return next();
    });

    return main_schema;
}
