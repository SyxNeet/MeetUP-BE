import { IdMongodb } from '@modules/shared/types/common.type';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ListOrderDto } from './dto/list-order.dto';
import { Order } from '@modules/shared/entities/order.entity';
export declare class OrderController {
    private readonly mainService;
    constructor(mainService: OrderService);
    findAll(query: ListOrderDto, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(idTour: IdMongodb, body: CreateOrderDto, req: any): Promise<Order>;
    update(id: string, body: UpdateOrderDto, req: any): Promise<void>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
    GetTransactionByCode(code: string): Promise<any>;
}
