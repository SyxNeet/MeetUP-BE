import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { UsersRepositoryInterface } from './interfaces/users.interface';
import { EStatus } from '@modules/shared/enums/status.enum';

@Injectable()
export class AppUserService {
    constructor(
        private readonly configService: ConfigService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
        @Inject('UsersRepositoryInterface')
        private readonly users_repository: UsersRepositoryInterface,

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
}
