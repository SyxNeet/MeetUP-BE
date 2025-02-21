import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { OrderRepositoryInterface } from '../interfaces/order.interface';
import { OrderDocument } from '@modules/shared/entities/order.entity';
export declare class OrderRepository extends BaseRepositoryAbstract<OrderDocument> implements OrderRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<OrderDocument>);
}
