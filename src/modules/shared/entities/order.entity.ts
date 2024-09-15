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
import { Tour } from './tour.entity';
import { Vendor } from '@modules/vendor/entities/vendor.entity';

export type OrderDocument = HydratedDocument<Order>;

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
        type: SchemaTypes.ObjectId
    })
    id: IdMongodb;

    @Prop({
        required: true,
        type: Number,
        default: 0
    })
    quality: number;

    @Prop({
        required: true,
        type: Number,
        default: 0
    })
    price: number;

    @Prop({
        required: true,
        type: Number,
        default: 0
    })
    total: number;

    @Prop({
        required: true,
        type: Number,
        default: 0
    })
    total_cost: number;

    @Prop({
        required: true,
        type: Number,
        default: 0
    })
    discount: number;
}

// "id": "6665fbcf2a7e6bc7958dd973",
//             "type": "service",
//             "quality": NumberInt("1"),
//             "price": NumberInt("1"),
//             "total": NumberInt("1"),
//             "discount": NumberInt("0")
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
    id: IdMongodb;

    @Prop({
        type: String
    })
    name: string;

    @Prop({
        type: String
    })
    unit: string;

    @Prop({
        required: true,
        type: Number
    })
    quality: number;

    @Prop({
        required: true,
        type: Number
    })
    price: number;

    @Prop({
        required: true,
        type: Number
    })
    total: number;

    @Prop({
        required: true,
        type: Number
    })
    discount: number;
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
export class Order extends BaseEntity {
    @Prop({
        type: String,
        required: true
    })
    date: string;

    @Prop({
        type: TotalPrice,
        required: true
    })
    price: TotalPrice;

    @Prop({
        type: String,
    })
    pick_up: string;

    @Prop({
        type: String,
    })
    address: string

    @Prop({
        required: true,
        type: String,
    })
    name: string

    @Prop({
        required: true,
        type: String,
    })
    email: string

    @Prop({
        type: String,
    })
    whatsapp: string

    @Prop({
        type: String,
    })
    messager: string

    @Prop({
        required: true,
        type: String
    })
    type: string;

    @Prop({
        required: true,
        type: SchemaTypes.ObjectId,
        ref: Tour.name
    })
    @Type(() => Tour)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    product_id: Tour;

    @Prop({
        type: [{
            type: LineItem,
            required: true
        }],
    })
    line_item: LineItem[];

    @Prop({
        type: [{
            type: ExtensionLineItem,
            required: true
        }],
    })
    extension: ExtensionLineItem[];

    @Prop({
        type: String,
        required: true
    })
    type_pay: string

    @Prop({
        type: SchemaTypes.ObjectId,
        ref: User.name,
    })
    @Type(() => User)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    customer_id: IdMongodb;

    @Prop({
        type: String,
        default: "pending",
        required: true
    })
    status: string

    @Prop({
        type: String,
        default: "app"
    })
    channel: string

    @Prop({
        type: String,
    })
    callback: string

    @Prop({
        type: String,
        required: true
    })
    code: string

    @Prop({
        type: SchemaTypes.Mixed
    })
    data_pay: any;

    @Prop({
        type: Number,
        default: 0
    })
    total: number;

    @Prop({
        type: Number,
        default: 0
    })
    pax: number;

    @Prop({
        type: Number,
        default: 0
    })
    commission: number;

    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Vendor.name,
        autopopulate: true,
    })
    @Type(() => Vendor)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    provider_code: Vendor;


    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        ref: Vendor.name,
    })
    @Type(() => Vendor)
    @Transform(
        (value) => value.obj.id,
        { toClassOnly: true },
    )
    vendorId: Vendor;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
OrderSchema.index({ customer_id: -1 });
OrderSchema.index({ customer_id: -1, type: -1 });
OrderSchema.index({ code: -1 }, { unique: true });
export const OrderSchemaFactory = (
) => {
    const main_schema = OrderSchema;
    main_schema.pre('findOneAndDelete', async function (next: NextFunction) {
        // OTHER USEFUL METHOD: getOptions, getPopulatedPaths, getQuery = getFilter, getUpdate
        const user = await this.model.findOne(this.getFilter());
        // await Promise.all([
        //   flash_card_model
        //     .deleteMany({
        //       user: user._id,
        //     })
        //     .exec(),
        //   collection_model
        //     .deleteMany({
        //       user: user._id,
        //     })
        //     .exec(),
        // ]);
        return next();
    });
    // tour_schema.virtual('default_address').get(function (this: TourDocument) {
    //     if (this.address.length) {
    //         return `${(this.address[0].street && ' ') || ''}${this.address[0].city} ${this.address[0].state
    //             } ${this.address[0].country}`;
    //     }
    // });
    return main_schema;
}