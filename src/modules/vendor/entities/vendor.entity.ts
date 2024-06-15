import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import mongoose, { Document, HydratedDocument, Model, SchemaTypes } from 'mongoose';
import { NextFunction } from 'express';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { UserRole } from '@modules/user-roles/entities/user-role.entity';
import { FlashCardDocument } from '@modules/flash-cards/entities/flash-card.entity';
import { CollectionDocument } from '@modules/collections/entities/collection.entity';
import { IdMongodb, LANGUAGES } from '@modules/shared/types/common.type';
import { EStatus, User } from '@modules/users/entities/user.entity';

export type VendorDocument = HydratedDocument<Vendor>;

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
export class Vendor extends BaseEntity {
    @Prop({
        required: true,
        unique: true,
    })
    name: string;

    @Prop({
        match: /^([+]\d{2})?\d{10}$/,
        // get: (phone_number: string) => {
        //     if (!phone_number) {
        //         return;
        //     }
        //     const last_four_digits = phone_number.slice(phone_number.length - 4);
        //     return `***-***-${last_four_digits}`;
        // },
    })
    phone: string | null;

    @Prop({
    })
    website: string;

    @Prop({
        required: true,
        unique: true,
        match: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
    })
    // @Expose({ name: 'mail', toPlainOnly: true })
    email: string;

    @Prop({
        type: String,
        enum: EStatus,
        default: EStatus.waitingForApproval,
    })
    is_active: EStatus;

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
    author: IdMongodb;
}

export const VendorSchema = SchemaFactory.createForClass(Vendor);
export const VendorSchemaFactory = (
) => {
    const main_schema = VendorSchema;

    main_schema.pre('findOneAndDelete', async function (next: NextFunction) {
        // OTHER USEFUL METHOD: getOptions, getPopulatedPaths, getQuery = getFilter, getUpdate
        const user = await this.model.findOne(this.getFilter());

        return next();
    });
    // main_schema.virtual('default_address').get(function (this: VendorDocument) {
    //     if (this.address.length) {
    //         return `${(this.address[0].street && ' ') || ''}${this.address[0].city} ${this.address[0].state
    //             } ${this.address[0].country}`;
    //     }
    // });
    return main_schema;
};
