/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
/// <reference types="mongoose/types/inferrawdoctype" />
import mongoose, { HydratedDocument } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Tour } from './tour.entity';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
export type OrderDocument = HydratedDocument<Order>;
declare class TotalPrice {
    total: number;
    total_cost: number;
    total_convert_vn: number;
    discount: number;
}
declare class LineItem {
    id: IdMongodb;
    quality: number;
    price: number;
    total: number;
    total_cost: number;
    discount: number;
}
declare class ExtensionLineItem {
    type: string;
    id: IdMongodb;
    name: string;
    unit: string;
    quality: number;
    price: number;
    total: number;
    discount: number;
}
export declare class Order extends BaseEntity {
    date: string;
    price: TotalPrice;
    pick_up: string;
    address: string;
    name: string;
    email: string;
    whatsapp: string;
    messager: string;
    type: string;
    product_id: Tour;
    line_item: LineItem[];
    extension: ExtensionLineItem[];
    type_pay: string;
    customer_id: IdMongodb;
    status: string;
    channel: string;
    callback: string;
    code: string;
    data_pay: any;
    total: number;
    pax: number;
    commission: number;
    provider_code: Vendor;
    vendorId: Vendor;
}
export declare const OrderSchema: mongoose.Schema<Order, mongoose.Model<Order, any, any, any, mongoose.Document<unknown, any, Order> & Order & Required<{
    _id: IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Order, mongoose.Document<unknown, {}, mongoose.FlatRecord<Order>> & mongoose.FlatRecord<Order> & Required<{
    _id: IdMongodb;
}>>;
export declare const OrderSchemaFactory: () => mongoose.Schema<Order, mongoose.Model<Order, any, any, any, mongoose.Document<unknown, any, Order> & Order & Required<{
    _id: IdMongodb;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Order, mongoose.Document<unknown, {}, mongoose.FlatRecord<Order>> & mongoose.FlatRecord<Order> & Required<{
    _id: IdMongodb;
}>>;
export {};
