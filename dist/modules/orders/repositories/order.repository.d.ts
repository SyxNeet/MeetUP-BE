import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { OrderDocument } from '../entities/order.entity';
import { OrderRepositoryInterface } from '../interfaces/order.interface';
export declare class OrderRepository extends BaseRepositoryAbstract<OrderDocument> implements OrderRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<OrderDocument>);
}
