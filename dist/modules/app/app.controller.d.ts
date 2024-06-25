import { AppService } from './app.service';
import { BookmarkPaginateDto } from './dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { AppCreateOrderDto } from './dto/app-create-order.dto';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { OrderService } from '@modules/orders/order.service';
import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
export declare class AppController {
    private readonly mainService;
    private readonly order_service;
    private readonly bookmark_service;
    private readonly weather_service;
    constructor(mainService: AppService, order_service: OrderService, bookmark_service: BookmarkService, weather_service: ToursWeatherService);
    home(): Promise<any>;
    homeTour(): Promise<any>;
    getAppConfig(): Promise<any>;
    createOrder(body: AppCreateOrderDto, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getOrderIPN(update: any): Promise<any>;
    getOrder(id: IdMongodb, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getOrderThanks(code: string, req: any, update: any): Promise<any>;
    getAllOrder(id: IdMongodb, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getBookmark(query: BookmarkPaginateDto, req: any, headers: CustomeHeaderDTO): Promise<any>;
    deleteBookmark(id: IdMongodb, req: any): Promise<any>;
    postBookmark(id: IdMongodb, req: any): Promise<any>;
}
