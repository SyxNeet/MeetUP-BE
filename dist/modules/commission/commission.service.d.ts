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
