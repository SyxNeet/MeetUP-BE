import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { UsersRepositoryInterface } from './interfaces/users.interface';
import { AppWalletService } from '../wallets/wallet.service';
export declare class AppUserService {
    private readonly configService;
    private cacheService;
    private readonly users_repository;
    private readonly walletService;
    constructor(configService: ConfigService, cacheService: Cache, users_repository: UsersRepositoryInterface, walletService: AppWalletService);
    updateFirstDeal(user: any): Promise<{
        messager: string;
    }>;
    deleteAccount(user: any): Promise<{
        messager: string;
    }>;
    getPay(user: any): Promise<(import("../../../shared/entities/wallet.entity").Wallet | {
        id: string;
        title: string;
    })[]>;
}
