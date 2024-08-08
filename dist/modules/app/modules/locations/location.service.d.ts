import { LocationRepositoryInterface } from '@modules/locations/interfaces/location.interface';
import { Cache } from 'cache-manager';
import { ConfigService } from '@nestjs/config';
import { IdMongodb } from '@modules/shared/types/common.type';
import { HttpService } from '@nestjs/axios';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { ResGiftByTourId } from '../gifts/dto/res.gift';
import { GetTourGiftDto } from '../tours/dto/req.tourgift.dto';
import { CurencyService } from '@modules/curency/curency.service';
export declare class AppLocationService {
    private readonly main_repository;
    private readonly gift_repository;
    private readonly configService;
    private readonly httpService;
    private readonly curency_service;
    private cacheService;
    constructor(main_repository: LocationRepositoryInterface, gift_repository: GiftRepositoryInterface, configService: ConfigService, httpService: HttpService, curency_service: CurencyService, cacheService: Cache);
    serviceGetLocation(query: any, user: any, other?: any): Promise<{
        count: number;
        items: any[];
    }>;
    getLocationById(id: any, user: any): Promise<({
        id: any;
        title: string;
        type: string;
        style: string;
        options: {
            limit: number;
            view_all?: undefined;
        };
    } | {
        id: any;
        title: string;
        type: string;
        style: string;
        options: {
            limit: number;
            view_all: boolean;
        };
    })[]>;
    getLocationGiftById(id: IdMongodb, body: GetTourGiftDto, other: any): Promise<{
        count: number;
        items: ResGiftByTourId[];
    }>;
    getLocationWeatherById(id: IdMongodb): Promise<unknown>;
    getLocationByIdMap(id: string): Promise<import("../../../shared/entities/location.entity").Location>;
    getLocationInfoById(id: any): Promise<import("../../../shared/entities/location.entity").Location>;
}
