import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { Order } from '../entities/order.entity';

export interface OrderRepositoryInterface extends BaseRepositoryInterface<Order> { }
