import { AppOrderService } from './order.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ReqOrderDto, ReqUpdateOrderDto } from './dto/req.order.dto';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { OrderService } from '@modules/orders/order.service';
import { AppCreateOrderDto, AppCreateOrderWebDto } from './dto/app-create-order.dto';
export declare class AppOrderController {
    private readonly mainService;
    private readonly order_service;
    constructor(mainService: AppOrderService, order_service: OrderService);
    createOrder(body: AppCreateOrderDto, headers: CustomeHeaderDTO, req: any): Promise<any>;
    createOrderWeb(body: AppCreateOrderWebDto, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getOrderWeb(code: string, headers: CustomeHeaderDTO): Promise<any>;
    updateOrder(id: IdMongodb, body: ReqUpdateOrderDto, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getOrderIPN(update: any): Promise<any>;
    getOrder(id: IdMongodb, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getOrderThanks(code: string, req: any, update: any, res: any): Promise<any>;
    getAllOrder(id: IdMongodb, query: ReqOrderDto, headers: CustomeHeaderDTO, req: any): Promise<any>;
}
