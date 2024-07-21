import { CurencyService } from '@modules/curency/curency.service';
import { OrderService } from '@modules/orders/order.service';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { OrderRepositoryInterface } from './interfaces/order.interface';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CommissionService } from '@modules/commission/commission.service';
import { ToursService } from '@modules/tours/tours.service';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { AppUserService } from '../users/user.service';
import { AppCreateOrderDto } from './dto/app-create-order.dto';
import { ReqUpdateOrderDto } from './dto/req.order.dto';
export declare class AppOrderService {
    private cacheService;
    private readonly main_repository;
    private readonly gift_repository;
    private readonly configService;
    private readonly curency_service;
    private readonly order_service;
    private readonly tourService;
    private readonly commissionService;
    private readonly price_service;
    private readonly service_service;
    private readonly user_service;
    constructor(cacheService: Cache, main_repository: OrderRepositoryInterface, gift_repository: GiftRepositoryInterface, configService: ConfigService, curency_service: CurencyService, order_service: OrderService, tourService: ToursService, commissionService: CommissionService, price_service: TourPriceService, service_service: TourServiceService, user_service: AppUserService);
    createOrder(body: AppCreateOrderDto, user: any, other: any): Promise<import("../../../shared/entities/order.entity").Order>;
    updateOrder(id: any, body: ReqUpdateOrderDto, other: any): Promise<import("../../../shared/entities/order.entity").Order>;
    getOrder(id: IdMongodb, user: any, other: any): Promise<import("../../../shared/entities/order.entity").Order>;
    getAllOrder(query: any, user: any, other: any): Promise<{
        count: number;
        items: any[];
    }>;
    getPrice(id: IdMongodb, quality: number, cost_location_go: number): Promise<{
        id: IdMongodb;
        quality: number;
        price: number;
        total: number;
        total_cost: number;
        discount: number;
    }>;
    getPriceService(id: IdMongodb, quality: number, type: string): Promise<{
        id: IdMongodb;
        type: string;
        quality: number;
        price: number;
        total: number;
        discount: number;
    }>;
    getIsFirstDeal(user: any): Promise<boolean>;
}
