import { Cache } from 'cache-manager';
import { TransactionRepositoryInterface } from './interfaces/transaction.interface';
export declare class AppTransactionService {
    private cacheService;
    private readonly main_repository;
    constructor(cacheService: Cache, main_repository: TransactionRepositoryInterface);
    addTransaction(data: any): Promise<import("../../../shared/entities/transaction.entity").Transaction>;
}
