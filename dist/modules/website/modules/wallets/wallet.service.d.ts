import { Cache } from 'cache-manager';
import { WalletRepositoryInterface } from './interfaces/wallet.interface';
export declare class AppWalletService {
    private cacheService;
    private readonly main_repository;
    constructor(cacheService: Cache, main_repository: WalletRepositoryInterface);
    getAllWallet(user: any): Promise<import("../../../shared/entities/wallet.entity").Wallet[]>;
    createWallet(pay_data: any, orderId: any): Promise<boolean>;
    getOneWallet(id: any): Promise<import("../../../shared/entities/wallet.entity").Wallet>;
}
