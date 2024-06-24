import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { SpecialRepositoryInterface } from './interfaces/special.interface';
import { Special } from '../shared/entities/special.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { Cache } from '@nestjs/cache-manager';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
export declare class SpecialService extends BaseServiceAbstract<Special> {
    private readonly main_repository;
    private readonly tour_repository;
    private readonly configService;
    private readonly curency_service;
    private readonly price_service;
    private readonly weather_service;
    private cacheService;
    constructor(main_repository: SpecialRepositoryInterface, tour_repository: ToursRepositoryInterface, configService: ConfigService, curency_service: CurencyService, price_service: TourPriceService, weather_service: ToursWeatherService, cacheService: Cache);
    serviceAddSpecial(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceGetSpecial(query: any, user: any, other: any): Promise<{
        count: number;
        items: any[];
    }>;
    serviceDelteSpecial(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceCheckSpecial(id: IdMongodb, user: any): Promise<boolean>;
}
