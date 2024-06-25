import { LocationRepositoryInterface } from '@modules/locations/interfaces/location.interface';
import { Cache } from 'cache-manager';
import { ResAppLocation } from './dto/res.location.dto';
import { ConfigService } from '@nestjs/config';
import { IdMongodb } from '@modules/shared/types/common.type';
import { HttpService } from '@nestjs/axios';
export declare class AppLocationService {
    private readonly main_repository;
    private readonly configService;
    private readonly httpService;
    private cacheService;
    constructor(main_repository: LocationRepositoryInterface, configService: ConfigService, httpService: HttpService, cacheService: Cache);
    serviceGetLocation(query: any, user: any): Promise<{
        count: number;
        items: ResAppLocation[];
    }>;
    getLocationById(id: any, user: any): Promise<{
        id: any;
        title: string;
        type: string;
        style: string;
        options: {
            limit: number;
        };
    }[]>;
    getLocationWeatherById(id: IdMongodb): Promise<unknown>;
}
