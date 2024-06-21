import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { BookmarkRepositoryInterface } from './interfaces/bookmark.interface';
import { Bookmark } from './entities/bookmark.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { Cache } from '@nestjs/cache-manager';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
export declare class BookmarkService extends BaseServiceAbstract<Bookmark> {
    private readonly main_repository;
    private readonly tour_repository;
    private readonly configService;
    private readonly curency_service;
    private readonly price_service;
    private readonly weather_service;
    private readonly bookmark_service;
    private cacheService;
    constructor(main_repository: BookmarkRepositoryInterface, tour_repository: ToursRepositoryInterface, configService: ConfigService, curency_service: CurencyService, price_service: TourPriceService, weather_service: ToursWeatherService, bookmark_service: BookmarkService, cacheService: Cache);
    serviceAddBookmark(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceGetBookmark(query: any, user: any, other: any): Promise<{
        count: number;
        items: any[];
    }>;
    serviceDelteBookmark(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceCheckBookmark(id: IdMongodb, user: any): Promise<boolean>;
}
