import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrderRepositoryInterface } from './interfaces/order.interface';
import { Order } from './entities/order.entity';
export declare class OrderService extends BaseServiceAbstract<Order> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: OrderRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    createBy(idTour: IdMongodb, create_dto: CreateOrderDto, user: any): Promise<Order>;
    update_by(id: IdMongodb, update_dto: UpdateOrderDto, user: any): Promise<void>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findByLangAndTourId(idTour: IdMongodb): Promise<Order[]>;
    serviceCreate(create_dto: any, user: any): Promise<Order>;
    serviceGetInfo(orderContent: any): Promise<Order>;
}
