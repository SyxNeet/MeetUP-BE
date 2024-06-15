import { AppService } from './app.service';
import { RelatedDto, ReviewOverviewDto, SearchDto } from './dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { AppCreateOrderDto } from './dto/app-create-order.dto';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { OrderService } from '@modules/orders/order.service';
export declare class AppController {
    private readonly mainService;
    private readonly order_service;
    constructor(mainService: AppService, order_service: OrderService);
    home(): Promise<any>;
    homeTour(): Promise<any>;
    getTourById(id: IdMongodb, req: any, headers: CustomeHeaderDTO): Promise<any>;
    getTourReviewByIdOverview(id: IdMongodb, query: ReviewOverviewDto, req: any): Promise<any>;
    getTourWeatherById(id: IdMongodb, req: any): Promise<any>;
    getTourRelatedById(id: IdMongodb, query: RelatedDto, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getTourCalendarById(id: IdMongodb, req: any): Promise<any>;
    getTourByTravelType(id: IdMongodb, query: SearchDto, req: any, headers: CustomeHeaderDTO): Promise<any>;
    getAppConfig(): Promise<any>;
    createOrder(body: AppCreateOrderDto, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getOrderIPN(update: any): Promise<any>;
    getOrder(id: IdMongodb, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getOrderThanks(code: string, req: any, update: any): Promise<any>;
    getAllOrder(id: IdMongodb, headers: CustomeHeaderDTO, req: any): Promise<any>;
}
