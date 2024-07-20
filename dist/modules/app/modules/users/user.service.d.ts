import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { UsersRepositoryInterface } from './interfaces/users.interface';
export declare class AppUserService {
    private readonly configService;
    private cacheService;
    private readonly users_repository;
    constructor(configService: ConfigService, cacheService: Cache, users_repository: UsersRepositoryInterface);
    updateFirstDeal(user: any): Promise<{
        messager: string;
    }>;
    deleteAccount(user: any): Promise<{
        messager: string;
    }>;
}
