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
import { AppWalletService } from '../wallets/wallet.service';
import { AppTransactionService } from '../transactions/transaction.service';
import { Order } from '@modules/shared/entities/order.entity';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { UsersRepositoryInterface } from '@modules/users/interfaces/users.interface';
import { User } from '@modules/shared/entities/user.entity';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';
export declare class AppOrderService {
    private cacheService;
    private readonly main_repository;
    private readonly gift_repository;
    private readonly tour_repository;
    private readonly user_repository;
    private readonly configService;
    private readonly curencyService;
    private readonly orderService;
    private readonly tourService;
    private readonly commissionService;
    private readonly priceService;
    private readonly serviceService;
    private readonly userService;
    private readonly walletService;
    private readonly transactionService;
    private readonly rabbitMqService;
    constructor(cacheService: Cache, main_repository: OrderRepositoryInterface, gift_repository: GiftRepositoryInterface, tour_repository: ToursRepositoryInterface, user_repository: UsersRepositoryInterface, configService: ConfigService, curencyService: CurencyService, orderService: OrderService, tourService: ToursService, commissionService: CommissionService, priceService: TourPriceService, serviceService: TourServiceService, userService: AppUserService, walletService: AppWalletService, transactionService: AppTransactionService, rabbitMqService: RabbitMqService);
    createOrder(body: AppCreateOrderDto, user: User, other: any): Promise<Order>;
    updateOrder(id: any, body: ReqUpdateOrderDto, other: any): Promise<Order>;
    getOrder(id: IdMongodb, user: any, other: any): Promise<Order>;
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
    updateIPNOrder(pay_data: any): Promise<"responsecode=1&desc=confirm-success" | "responsecode=0&desc=confirm-fail">;
    serviceGetPayData(type_pay: any, orderContent: any, lang: any): Promise<Order>;
    updateThankOrder(code: any, pay_data: any, user: any, other: any): Promise<{
        message: string;
    }>;
}
