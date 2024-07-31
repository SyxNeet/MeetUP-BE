import { WifiRepositoryInterface } from '@modules/shared/interfaces/wifi.interface';
import { Cache } from 'cache-manager';
export declare class AppWifiService {
    private readonly main_repository;
    private cacheService;
    constructor(main_repository: WifiRepositoryInterface, cacheService: Cache);
    getCode(query: any): Promise<import("../../../vendor/entities/vendor.entity").Vendor>;
}
