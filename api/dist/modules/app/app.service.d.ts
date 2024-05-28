import { RelatedDto, SearchDto } from './dto/search.dto';
import { ToursService } from '@modules/tours/tours.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ConfigService } from '@nestjs/config';
import { ResTourById } from './dto/res.tour-detai.dto';
import { TourScheduleService } from '@modules/tour-schedule/tour-schedule.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursReviewService } from '@modules/tour-reviews/tours-review.service';
import { HttpService } from '@nestjs/axios';
import { Cache } from 'cache-manager';
export declare class AppService {
    private readonly main_repository;
    private tourService;
    private readonly configService;
    private readonly schedule_service;
    private readonly price_service;
    private readonly review_service;
    private readonly httpService;
    private cacheService;
    constructor(main_repository: ToursRepositoryInterface, tourService: ToursService, configService: ConfigService, schedule_service: TourScheduleService, price_service: TourPriceService, review_service: ToursReviewService, httpService: HttpService, cacheService: Cache);
    getHome(): Promise<any>;
    getHomeTour(): Promise<any>;
    getTourByTravelTour(id: IdMongodb, body: SearchDto): Promise<{
        type: string;
        count: number;
        items: any[];
    }>;
    getTourRelatedById(id: IdMongodb, body: RelatedDto): Promise<{
        count: number;
        items: any[];
    }>;
    getTourCalendarById(id: IdMongodb, body: any): Promise<{
        data: string[];
    }>;
    getTourById(id: IdMongodb): Promise<ResTourById>;
    getTourReviewByIdOverview(id: IdMongodb, options: any): Promise<import("@modules/shared/types/common.type").FindAllResponse<import("../tour-reviews/entities/tour.review.entity").TourReview>>;
    getTourWeatherById(id: IdMongodb): Promise<unknown>;
}
