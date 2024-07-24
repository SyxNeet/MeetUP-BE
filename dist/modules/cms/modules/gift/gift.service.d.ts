import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { GiftRepositoryInterface } from './interfaces/gift.interface';
import { Gift } from '../../../shared/entities/gift.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { Cache } from '@nestjs/cache-manager';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { CreateGiftDto } from './dto/create-gift.dto';
import { CMSGetGiftDto } from './dto/req.gift.dto';
export declare class GiftService extends BaseServiceAbstract<Gift> {
    private readonly main_repository;
    private readonly tour_repository;
    private readonly configService;
    private readonly curency_service;
    private readonly price_service;
    private readonly weather_service;
    private cacheService;
    constructor(main_repository: GiftRepositoryInterface, tour_repository: ToursRepositoryInterface, configService: ConfigService, curency_service: CurencyService, price_service: TourPriceService, weather_service: ToursWeatherService, cacheService: Cache);
    getAll(query: CMSGetGiftDto, user: any): Promise<{
        count: number;
        items: any[];
    }>;
    createModify(create_dto: CreateGiftDto, user: any): Promise<Gift>;
    update(id: IdMongodb, update_dto: any): Promise<any>;
    findOne(id: IdMongodb): Promise<any>;
    serviceAddGift(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceGetGift(query: any, user: any, other: any): Promise<{
        count: number;
        items: any[];
    }>;
    serviceDelteGift(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceCheckGift(id: IdMongodb, user: any): Promise<boolean>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
}
