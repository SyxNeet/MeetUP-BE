import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Commission } from './entities/commission.entity';
import mongoose, { Model } from 'mongoose';
import { Order } from '@modules/shared/entities/order.entity';

@Injectable()
export class CommissionService {
  constructor(
    @InjectModel(Commission.name)
    protected commissionModel: Model<Commission>,
    @InjectModel(Order.name)
    protected orderModel: Model<Order>,
  ) {}

  async createCommission({
    paxQuantity: paxQuantity,
    commission: commission,
    commissionFirstDeal: commissionFirstDeal,
    orderId: orderId,
  }: {
    paxQuantity: number;
    commission: number;
    commissionFirstDeal: number;
    orderId: any;
  }) {
    // const isCommissionFirstDeal = await this.orderModel.findOne({
    // })
    // await this.commissionModel.create({
    //     commission:
    // })
  }
}
