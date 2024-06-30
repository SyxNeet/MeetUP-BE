import { Cache } from 'cache-manager';
import { ConfigService } from '@nestjs/config';
import { SpecialRepositoryInterface } from '@modules/specials/interfaces/special.interface';
export declare class AppSpecialService {
    private readonly main_repository;
    private readonly configService;
    private cacheService;
    constructor(main_repository: SpecialRepositoryInterface, configService: ConfigService, cacheService: Cache);
}
