import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { TransactionRepositoryInterface } from './interfaces/transaction.interface';

@Injectable()
export class AppTransactionService {
    constructor(
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
        @Inject('TransactionRepositoryInterface')
        private readonly main_repository: TransactionRepositoryInterface,

    ) {
    }

    async addTransaction(data) {
        return this.main_repository.create(data)
    }
}
