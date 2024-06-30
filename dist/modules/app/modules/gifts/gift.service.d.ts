import { Cache } from 'cache-manager';
import { ConfigService } from '@nestjs/config';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { CurencyService } from '@modules/curency/curency.service';
import { ResGiftByTourId } from './dto/res.gift';
import { SearchGiftFilterDto } from './dto/req.filter';
export declare class AppGiftService {
    private readonly main_repository;
    private readonly configService;
    private readonly curency_service;
    private cacheService;
    constructor(main_repository: GiftRepositoryInterface, configService: ConfigService, curency_service: CurencyService, cacheService: Cache);
    getGiftFilter(query: SearchGiftFilterDto, other: any): Promise<{
        count: number;
        items: ResGiftByTourId[];
    }>;
}
