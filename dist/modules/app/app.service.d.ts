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
/// <reference types="mongoose" />
/// <reference types="mongoose/types/inferschematype" />
import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { CurencyService } from '@modules/curency/curency.service';
import { LangService } from '@modules/langs/lang.service';
import { OrderService } from '@modules/orders/order.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursReviewService } from '@modules/tour-reviews/tours-review.service';
import { TourScheduleService } from '@modules/tour-schedule/tour-schedule.service';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ToursService } from '@modules/tours/tours.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { AppCreateOrderDto } from './dto/app-create-order.dto';
import { ResTourById } from './dto/res.tour-detai.dto';
import { RelatedDto, SearchDto } from './dto/search.dto';
export declare class AppService {
    private readonly main_repository;
    private readonly tourService;
    private readonly configService;
    private readonly schedule_service;
    private readonly price_service;
    private readonly review_service;
    private readonly service_service;
    private readonly curency_service;
    private readonly order_service;
    private readonly lang_service;
    private readonly weather_service;
    private readonly bookmark_service;
    private readonly httpService;
    private cacheService;
    constructor(main_repository: ToursRepositoryInterface, tourService: ToursService, configService: ConfigService, schedule_service: TourScheduleService, price_service: TourPriceService, review_service: ToursReviewService, service_service: TourServiceService, curency_service: CurencyService, order_service: OrderService, lang_service: LangService, weather_service: ToursWeatherService, bookmark_service: BookmarkService, httpService: HttpService, cacheService: Cache);
    getAppConfig(): Promise<{
        in_review: boolean;
        curency: {
            id: string | import("mongoose").Schema.Types.ObjectId;
            slug: string;
            name: string;
            is_default: boolean;
            transfer: number;
            buy: number;
            sell: number;
            icon: string;
            symbol: string;
        }[];
        langs: {
            id: string | import("mongoose").Schema.Types.ObjectId;
            slug: string;
            name: string;
            icon: string;
            is_default: boolean;
        }[];
    }>;
    getHome(): Promise<any>;
    getHomeTour(): Promise<any>;
    getTourByTravelTour(id: IdMongodb, body: SearchDto, other: any): Promise<{
        type: string;
        count: number;
        items: any[];
    }>;
    getTourRelatedById(id: IdMongodb, body: RelatedDto, other: any): Promise<{
        count: number;
        items: any[];
    }>;
    getTourCalendarById(id: IdMongodb, body: any): Promise<{
        data: string[];
    }>;
    getTourById(id: IdMongodb, other: any): Promise<ResTourById>;
    getTourReviewByIdOverview(id: IdMongodb, options: any): Promise<import("@modules/shared/types/common.type").FindAllResponse<import("../tour-reviews/entities/tour.review.entity").TourReview>>;
    createOrder(body: AppCreateOrderDto, user: any, other: any): Promise<import("../orders/entities/order.entity").Order>;
    getPrice(id: IdMongodb, quality: number): Promise<{
        id: IdMongodb;
        quality: number;
        price: number;
        total: number;
        discount: number;
    }>;
    getPriceService(id: IdMongodb, quality: number): Promise<{
        id: IdMongodb;
        quality: number;
        price: number;
        total: number;
        discount: number;
    }>;
    getOrder(id: IdMongodb, user: any, other: any): Promise<import("../orders/entities/order.entity").Order>;
    getAllOrder(user: any, other: any): Promise<import("../orders/entities/order.entity").Order[]>;
    serviceGetLocation(query: any, user: any): Promise<void>;
}
