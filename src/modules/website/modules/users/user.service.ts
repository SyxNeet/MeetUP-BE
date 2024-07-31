import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { UsersRepositoryInterface } from './interfaces/users.interface';
import { EStatus } from '@modules/shared/enums/status.enum';
import { IdMongodb } from '@modules/shared/types/common.type';
import { AppWalletService } from '../wallets/wallet.service';

@Injectable()
export class AppUserService {
    constructor(
        private readonly configService: ConfigService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
        @Inject('UsersRepositoryInterface')
        private readonly users_repository: UsersRepositoryInterface,
        @Inject(forwardRef(() => AppWalletService))
        private readonly walletService: AppWalletService,

    ) {
    }

    async updateFirstDeal(
        user,
    ) {
        try {
            await this.users_repository.update(user?._id, {
                isFirstOrder: false
            });
            return {
                messager: "success"
            }
        } catch (error) {
            throw error;
        }
    }

    async deleteAccount(
        user,
    ) {
        try {
            await this.users_repository.update(user?._id, {
                is_active: EStatus.delete
            });
            return {
                messager: "success"
            }
        } catch (error) {
            throw error;
        }
    }

    async getPay(user) {
        // get phuong thuc thanh toan
        const listPay = await this.walletService.getAllWallet(user);
        if (listPay) {
            return [
                ...listPay.map(item => ({
                    id: item?._id,
                    title: item?.vpc_CardNum,
                    vpc_Card: item?.vpc_Card
                })),
                {
                    id: "onepay",
                    title: "Visa Card"
                },
                {
                    id: "APPLEPAY",
                    title: "Apple Pay"
                }
            ]
        } else {
            return [
                {
                    id: "onepay",
                    title: "Visa Card"
                },
                {
                    id: "APPLEPAY",
                    title: "Apple Pay"
                }
            ]
        }
    }
}
