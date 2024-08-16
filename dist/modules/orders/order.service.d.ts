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
import { EmailService } from '@modules/email/email.service';
import { Transaction } from '@modules/shared/entities/transaction.entity';
export declare class OrderService extends BaseServiceAbstract<Order> {
    protected orderModel: Model<Order>;
    protected transactionModel: Model<Transaction>;
    private readonly main_repository;
    private readonly gift_repository;
    private caslAbilityFactory;
    private curency_service;
    private tourPrice_service;
    private tourService_service;
    private tour_service;
    private configService;
    private readonly emailService;
    constructor(orderModel: Model<Order>, transactionModel: Model<Transaction>, main_repository: OrderRepositoryInterface, gift_repository: GiftRepositoryInterface, caslAbilityFactory: CaslAbilityFactory, curency_service: CurencyService, tourPrice_service: TourPriceService, tourService_service: TourServiceService, tour_service: ToursService, configService: ConfigService, emailService: EmailService);
    findAllOrder(query: ListOrderDto): Promise<{
        count: any;
        items: any[];
    }>;
    findOne(id: IdMongodb): Promise<Order>;
    transactionByCode(code: string): Promise<any>;
    orderInfo(orderContent: any, other: any): Promise<Order>;
    createBy(idTour: IdMongodb, create_dto: CreateOrderDto, user: any): Promise<Order>;
    update_by(id: IdMongodb, update_dto: UpdateOrderDto, user: any): Promise<void>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findByLangAndTourId(idTour: IdMongodb): Promise<Order[]>;
    serviceCreate(create_dto: any): Promise<Order>;
    serviceGetOne(id: IdMongodb, user: any): Promise<Order>;
    serviceGetOneByCode(code: string): Promise<Order>;
    serviceGetAll(user: any): Promise<Order[]>;
    serviceGetInfo(orderContent: any, other: any): Promise<Order>;
    handleEmailNewOrder(msg: any): Promise<boolean>;
}
