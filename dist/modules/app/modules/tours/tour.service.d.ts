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
import { ResTourStyleList } from '@modules/app/dto/res.search.dto';
import { ResTourById } from '@modules/app/dto/res.tour-detai.dto';
import { RelatedDto, SearchDto } from '@modules/app/dto/search.dto';
import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { CurencyService } from '@modules/curency/curency.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursReviewService } from '@modules/tour-reviews/tours-review.service';
import { TourScheduleService } from '@modules/tour-schedule/tour-schedule.service';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ToursService } from '@modules/tours/tours.service';
import { TravelTypeRepositoryInterface } from '@modules/travel-type/interfaces/travel-type.interface';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { QuerySettingFilter, SearchAutoCompalteDto } from './dto/req.autocomplate.dto';
import { GoogleMapService } from '@modules/google-map/google-map.service';
import { SearchFilterDto } from './dto/req.filter.dto';
import { Model } from 'mongoose';
import { Tour } from '@modules/shared/entities/tour.entity';
import { GetTourGiftDto } from './dto/req.tourgift.dto';
import { ResGiftByTourId } from '../gifts/dto/res.gift';
import { GiftRepositoryInterface } from './interfaces/gift.interface';
import { RecentlViewedRepositoryInterface } from './interfaces/recentl-viewed.interface';
import { HistorySearchRepositoryInterface } from './interfaces/history-search.interface';
import { AppOrderService } from '../orders/order.service';
import { AppLocationService } from '../locations/location.service';
import { TourContent } from '@modules/shared/entities/tour-content.entity';
export declare class AppTourService {
    protected tourModel: Model<Tour>;
    protected tourContentModel: Model<TourContent>;
    private readonly main_repository;
    private readonly travel_tour_repository;
    private readonly gift_repository;
    private readonly recentlViewed_repository;
    private readonly historySearch_repository;
    private readonly tourService;
    private readonly configService;
    private readonly schedule_service;
    private readonly price_service;
    private readonly review_service;
    private readonly service_service;
    private readonly curency_service;
    private readonly weather_service;
    private readonly bookmark_service;
    private readonly google_map_service;
    private readonly order_service;
    private readonly location_service;
    private cacheService;
    constructor(tourModel: Model<Tour>, tourContentModel: Model<TourContent>, main_repository: ToursRepositoryInterface, travel_tour_repository: TravelTypeRepositoryInterface, gift_repository: GiftRepositoryInterface, recentlViewed_repository: RecentlViewedRepositoryInterface, historySearch_repository: HistorySearchRepositoryInterface, tourService: ToursService, configService: ConfigService, schedule_service: TourScheduleService, price_service: TourPriceService, review_service: ToursReviewService, service_service: TourServiceService, curency_service: CurencyService, weather_service: ToursWeatherService, bookmark_service: BookmarkService, google_map_service: GoogleMapService, order_service: AppOrderService, location_service: AppLocationService, cacheService: Cache);
    getTourSettingsFillter(query: QuerySettingFilter): Promise<unknown>;
    getTourFilter(query: SearchFilterDto, other: any): Promise<{
        count: number;
        items: any[];
    }>;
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
    getTourBySlug(slug: string, other: any): Promise<ResTourById>;
    getTourReviewByIdOverview(id: IdMongodb, options: any): Promise<import("@modules/shared/types/common.type").FindAllResponse<import("../../../tour-reviews/entities/tour.review.entity").TourReview>>;
    getTourReviewByGoogle(id: IdMongodb): Promise<any>;
    getPrice(id: IdMongodb, quality: number): Promise<{
        id: IdMongodb;
        quality: number;
        price: number;
        total: number;
        discount: number;
    }>;
    getTourGiftById(id: IdMongodb, body: GetTourGiftDto, other: any): Promise<{
        count: number;
        items: ResGiftByTourId[];
    }>;
    getPriceService(id: IdMongodb, quality: number): Promise<{
        id: IdMongodb;
        quality: number;
        price: number;
        total: number;
        discount: number;
    }>;
    getTourAutoComplate(body: SearchAutoCompalteDto, other: any): Promise<{
        location: any[];
        data_tour: any[];
        history?: undefined;
    } | {
        history: string[];
        data_tour: any[];
        location?: undefined;
    }>;
    genContent(id: IdMongodb, other: any): Promise<ResTourStyleList>;
    genContentForList(item: any, { curency_setting, lang, user, content }: {
        curency_setting: any;
        lang: any;
        user: any;
        content?: any;
    }): Promise<ResTourStyleList>;
}
