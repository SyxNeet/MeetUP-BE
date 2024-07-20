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
import { Commission } from './entities/commission.entity';
import { Model } from 'mongoose';
import { Order } from '@modules/shared/entities/order.entity';
export declare class CommissionService {
    protected commissionModel: Model<Commission>;
    protected orderModel: Model<Order>;
    constructor(commissionModel: Model<Commission>, orderModel: Model<Order>);
    createCommission({ paxQuantity: paxQuantity, commission: commission, commissionFirstDeal: commissionFirstDeal, orderId: orderId, }: {
        paxQuantity: number;
        commission: number;
        commissionFirstDeal: number;
        orderId: any;
    }): Promise<void>;
}
