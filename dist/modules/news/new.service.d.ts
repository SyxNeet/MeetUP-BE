import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { NewRepositoryInterface } from './interfaces/new.interface';
import { New } from '../shared/entities/new.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ConfigService } from '@nestjs/config';
import { Cache } from '@nestjs/cache-manager';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { CreateNewDto } from './dto/create-new.dto';
import { CMSGetNewDto } from './dto/req.new.dto';
export declare class NewService extends BaseServiceAbstract<New> {
    private readonly main_repository;
    private readonly configService;
    private readonly curency_service;
    private readonly price_service;
    private readonly weather_service;
    private cacheService;
    constructor(main_repository: NewRepositoryInterface, configService: ConfigService, curency_service: CurencyService, price_service: TourPriceService, weather_service: ToursWeatherService, cacheService: Cache);
    getAll(query: CMSGetNewDto, user: any): Promise<{
        count: number;
        items: any[];
    }>;
    createModify(create_dto: CreateNewDto, user: any): Promise<New>;
    update(id: IdMongodb, update_dto: any): Promise<any>;
    findOne(id: IdMongodb): Promise<any>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
}
