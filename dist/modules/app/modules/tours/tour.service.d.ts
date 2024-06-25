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
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
export declare class AppTourService {
    private readonly main_repository;
    private readonly tourService;
    private readonly configService;
    private readonly schedule_service;
    private readonly price_service;
    private readonly review_service;
    private readonly service_service;
    private readonly curency_service;
    private readonly weather_service;
    private readonly bookmark_service;
    private cacheService;
    constructor(main_repository: ToursRepositoryInterface, tourService: ToursService, configService: ConfigService, schedule_service: TourScheduleService, price_service: TourPriceService, review_service: ToursReviewService, service_service: TourServiceService, curency_service: CurencyService, weather_service: ToursWeatherService, bookmark_service: BookmarkService, cacheService: Cache);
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
    getTourReviewByIdOverview(id: IdMongodb, options: any): Promise<import("@modules/shared/types/common.type").FindAllResponse<import("../../../tour-reviews/entities/tour.review.entity").TourReview>>;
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
    getTourAutoComplate(body: SearchDto, other: any): Promise<void>;
}
