import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { WalletRepositoryInterface } from './interfaces/wallet.interface';

@Injectable()
export class AppWalletService {
    constructor(
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
        @Inject('WalletRepositoryInterface')
        private readonly main_repository: WalletRepositoryInterface,

    ) {
    }

    async getAllWallet(user) {
        return this.main_repository.findAllNoCount({
            userId: user?._id
        })
    }
}
