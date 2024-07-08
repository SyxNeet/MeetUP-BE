import { Cache } from 'cache-manager';
import { ConfigService } from '@nestjs/config';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { CurencyService } from '@modules/curency/curency.service';
import { ResGiftByTourId } from './dto/res.gift';
import { SearchGiftFilterDto } from './dto/req.filter';
import { RelatedDto } from '@modules/app/dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursService } from '@modules/tours/tours.service';
export declare class AppGiftService {
    private readonly main_repository;
    private readonly configService;
    private readonly curency_service;
    private readonly tour_service;
    private cacheService;
    constructor(main_repository: GiftRepositoryInterface, configService: ConfigService, curency_service: CurencyService, tour_service: ToursService, cacheService: Cache);
    getGiftFilter(query: SearchGiftFilterDto, other: any): Promise<{
        count: number;
        items: ResGiftByTourId[];
    }>;
    serviceGetTourByGift(id: IdMongodb, query: RelatedDto, other: any): Promise<{
        count: number;
        data: any;
    }>;
}
