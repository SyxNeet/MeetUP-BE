import { CurencyService } from '@modules/curency/curency.service';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { Cache } from '@nestjs/cache-manager';
import { ConfigService } from '@nestjs/config';
import { Category } from '../shared/entities/categories.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CMSGetCategoryDto } from './dto/req.category.dto';
import { CategoryRepositoryInterface } from './interfaces/category.interface';
export declare class CategoryService extends BaseServiceAbstract<Category> {
    private readonly main_repository;
    private readonly configService;
    private readonly curency_service;
    private readonly price_service;
    private readonly weather_service;
    private cacheService;
    constructor(main_repository: CategoryRepositoryInterface, configService: ConfigService, curency_service: CurencyService, price_service: TourPriceService, weather_service: ToursWeatherService, cacheService: Cache);
    getAll(query: CMSGetCategoryDto, user: any): Promise<{
        count: number;
        items: any[];
    }>;
    createModify(create_dto: CreateCategoryDto, user: any): Promise<Category>;
    update(id: IdMongodb, update_dto: any): Promise<any>;
    findOne(id: IdMongodb): Promise<any>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
}
