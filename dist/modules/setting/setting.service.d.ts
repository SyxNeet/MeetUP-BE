import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { SettingRepositoryInterface } from './interfaces/setting.interface';
import { Setting } from '../shared/entities/setting.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { Cache } from '@nestjs/cache-manager';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { CMSGetSettingDto } from './dto/req.setting.dto';
export declare class SettingService extends BaseServiceAbstract<Setting> {
    private readonly main_repository;
    private readonly tour_repository;
    private readonly configService;
    private readonly curency_service;
    private readonly price_service;
    private readonly weather_service;
    private cacheService;
    constructor(main_repository: SettingRepositoryInterface, tour_repository: ToursRepositoryInterface, configService: ConfigService, curency_service: CurencyService, price_service: TourPriceService, weather_service: ToursWeatherService, cacheService: Cache);
    getAll(query: CMSGetSettingDto, user: any): Promise<{
        count: number;
        items: any[];
    }>;
    update(id: IdMongodb, update_dto: any): Promise<any>;
    findOne(id: IdMongodb): Promise<any>;
    serviceGetSetting(id: IdMongodb): Promise<Setting>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
}
