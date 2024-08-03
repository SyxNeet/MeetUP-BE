import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourWeather } from './entities/weather.entity';
import { TourWeatherRepositoryInterface } from './interfaces/tour-weather.interface';
import { ToursService } from '@modules/tours/tours.service';
import { Cache } from '@nestjs/cache-manager';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
export declare class ToursWeatherService extends BaseServiceAbstract<TourWeather> {
    private readonly main_repository;
    private caslAbilityFactory;
    private readonly configService;
    private tourService;
    private readonly httpService;
    private cacheService;
    constructor(main_repository: TourWeatherRepositoryInterface, caslAbilityFactory: CaslAbilityFactory, configService: ConfigService, tourService: ToursService, httpService: HttpService, cacheService: Cache);
    findWeatherByTourId(id: IdMongodb, options: any): Promise<import("@modules/shared/types/common.type").FindAllResponse<TourWeather>>;
    getTourWeatherById(id: IdMongodb): Promise<unknown>;
    getTourWeatherByLocation(lat: number, long: number): Promise<unknown>;
}
