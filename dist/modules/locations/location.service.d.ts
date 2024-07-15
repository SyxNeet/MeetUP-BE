import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { LocationRepositoryInterface } from './interfaces/location.interface';
import { Location } from '../shared/entities/location.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { Cache } from '@nestjs/cache-manager';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { CMSGetLocationDto } from './dto/req.location.dto';
export declare class LocationService extends BaseServiceAbstract<Location> {
    private readonly main_repository;
    private readonly tour_repository;
    private readonly configService;
    private readonly curency_service;
    private readonly price_service;
    private readonly weather_service;
    private cacheService;
    constructor(main_repository: LocationRepositoryInterface, tour_repository: ToursRepositoryInterface, configService: ConfigService, curency_service: CurencyService, price_service: TourPriceService, weather_service: ToursWeatherService, cacheService: Cache);
    getAll(query: CMSGetLocationDto, user: any): Promise<{
        count: number;
        items: any[];
    }>;
    createModify(create_dto: CreateLocationDto, user: any): Promise<Location>;
    update(id: IdMongodb, update_dto: any): Promise<any>;
    findOne(id: IdMongodb): Promise<any>;
    serviceAddLocation(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceGetLocation(query: any, user: any, other: any): Promise<{
        count: number;
        items: any[];
    }>;
    serviceDelteLocation(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceCheckLocation(id: IdMongodb, user: any): Promise<boolean>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
}
