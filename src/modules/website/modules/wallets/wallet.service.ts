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

    async createWallet(pay_data, orderId) {
        console.log('pay_data',pay_data);
        if (pay_data?.vpc_TokenNum && pay_data?.vpc_TokenExp) {
            const checkExists = await this.main_repository.findOneByCondition({
                vpc_TokenNum: pay_data?.vpc_TokenNum
            })
            if (!checkExists) {
                this.main_repository.create({
                    vpc_TokenNum: pay_data?.vpc_TokenNum,
                    vpc_TokenExp: pay_data?.vpc_TokenExp,
                    vpc_Card: pay_data?.vpc_Card,
                    vpc_CardUid: pay_data?.vpc_CardUid,
                    vpc_CardNum: pay_data?.vpc_CardNum,
                    vpc_ItaBank: pay_data?.vpc_ItaBank,
                    status: "success",
                    userId: orderId?.customer_id,
                    type: "onepay",
                })
            }
        }
        return true;
    }

    async getOneWallet(id) {
        const checkExists = await this.main_repository.findOneById(id)
        if (checkExists) {
            return checkExists;
        } else {
            return null;
        }
    }
}
