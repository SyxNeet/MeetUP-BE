import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
export declare class AppDefaultService {
    private readonly configService;
    private cacheService;
    constructor(configService: ConfigService, cacheService: Cache);
}
