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
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrderRepositoryInterface } from './interfaces/order.interface';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { ToursService } from '@modules/tours/tours.service';
import { ConfigService } from '@nestjs/config';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { Model } from 'mongoose';
import { ListOrderDto } from './dto/list-order.dto';
import { Order } from '@modules/shared/entities/order.entity';
export declare class OrderService extends BaseServiceAbstract<Order> {
    private readonly main_repository;
    private readonly gift_repository;
    private caslAbilityFactory;
    private curency_service;
    private tourPrice_service;
    private tourService_service;
    private tour_service;
    private config_service;
    protected orderModel: Model<Order>;
    constructor(main_repository: OrderRepositoryInterface, gift_repository: GiftRepositoryInterface, caslAbilityFactory: CaslAbilityFactory, curency_service: CurencyService, tourPrice_service: TourPriceService, tourService_service: TourServiceService, tour_service: ToursService, config_service: ConfigService, orderModel: Model<Order>);
    findAllOrder(query: ListOrderDto): Promise<{
        count: any;
        items: any[];
    }>;
    createBy(idTour: IdMongodb, create_dto: CreateOrderDto, user: any): Promise<Order>;
    update_by(id: IdMongodb, update_dto: UpdateOrderDto, user: any): Promise<void>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findByLangAndTourId(idTour: IdMongodb): Promise<Order[]>;
    serviceCreate(create_dto: any, user: any): Promise<Order>;
    serviceGetOne(id: IdMongodb, user: any): Promise<Order>;
    serviceGetAll(user: any): Promise<Order[]>;
    serviceGetInfo(orderContent: any, other: any): Promise<Order>;
    serviceGetPayData(orderContent: any, lang: any): Promise<Order>;
    updateThankOrder(code: any, pay_data: any, user: any, other: any): Promise<{
        message: string;
    }>;
    updateIPNOrder(pay_data: any): Promise<"responsecode=1&desc=confirm-success" | "responsecode=0&desc=confirm-fail">;
}
