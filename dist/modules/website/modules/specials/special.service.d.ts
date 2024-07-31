import { Cache } from 'cache-manager';
import { ConfigService } from '@nestjs/config';
import { SpecialRepositoryInterface } from '@modules/specials/interfaces/special.interface';
import { ResAppSpecial } from './dto/res.special.dto';
export declare class AppSpecialService {
    private readonly main_repository;
    private readonly configService;
    private cacheService;
    constructor(main_repository: SpecialRepositoryInterface, configService: ConfigService, cacheService: Cache);
    serviceGetSpecialByLocation(id: any, query: any, user: any): Promise<{
        count: number;
        items: ResAppSpecial[];
    }>;
}
