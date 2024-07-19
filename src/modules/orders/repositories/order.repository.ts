import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderRepositoryInterface } from '../interfaces/order.interface';
import { Order, OrderDocument } from '@modules/shared/entities/order.entity';

@Injectable()
export class OrderRepository
    extends BaseRepositoryAbstract<OrderDocument>
    implements OrderRepositoryInterface {
    constructor(
        @InjectModel(Order.name)
        private readonly main_model: Model<OrderDocument>,
    ) {
        super(main_model);
    }

}
