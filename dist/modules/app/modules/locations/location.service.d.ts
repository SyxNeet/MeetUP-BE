import { LocationRepositoryInterface } from '@modules/locations/interfaces/location.interface';
import { Cache } from 'cache-manager';
import { ResAppLocation } from './dto/res.location.dto';
import { ConfigService } from '@nestjs/config';
export declare class AppLocationService {
    private readonly main_repository;
    private readonly configService;
    private cacheService;
    constructor(main_repository: LocationRepositoryInterface, configService: ConfigService, cacheService: Cache);
    serviceGetLocation(query: any, user: any): Promise<{
        count: number;
        items: ResAppLocation[];
    }>;
}
