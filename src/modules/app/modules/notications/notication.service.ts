import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { FirebaseTokenRepositoryInterface } from './interfaces/firebase-token.interface';
import { AppGetNoticationDto, AppReadNoticationDto } from './dto/req.notication.dto';
import { QueryOptions } from 'mongoose';
import { FirebaseToken } from '@modules/shared/entities/firebase-token.entity';
import { NoticationRepositoryInterface } from './interfaces/notication.interface';
import { Notication } from '@modules/shared/entities/notication.entity';
import { I18nContext } from 'nestjs-i18n';

@Injectable()
export class AppNoticationService {
    constructor(
        private readonly configService: ConfigService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
        @Inject('NoticationRepositoryInterface')
        private readonly main_repository: NoticationRepositoryInterface,
        @Inject('FirebaseTokenRepositoryInterface')
        private readonly firebaseToken_repository: FirebaseTokenRepositoryInterface,

    ) {
    }

    async addTokenNotication(
        token: string,
        user,
    ) {
        try {
            const tokenIntoken = await this.firebaseToken_repository.findOneByCondition({
                userId: user?._id,
                token: token,
            })
            if (tokenIntoken) {
                await this.firebaseToken_repository.update(tokenIntoken?._id, {
                    timestamp: new Date().valueOf()
                })
            } else {
                await this.firebaseToken_repository.create({
                    userId: user?._id,
                    token: token,
                    timestamp: Math.floor(Date.now() / 1000) | 0
                })
            }
            return {
                messager: "success"
            }
        } catch (error) {
            throw error;
        }
    }


    async getNotication(query: AppGetNoticationDto, user) {
        const { page, limit, ...filter } = query;
        let options: QueryOptions<Notication> = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
            sort: {
                created_at: -1,
            }
        }
        return await this.main_repository.findAll({
            userId: user?._id
        }, null, options)
    }

    async readNotication(body: AppReadNoticationDto, user) {
        try {
            if (body.id == "all") {
                await this.main_repository.updateCondition({
                    userId: user?._id,
                    is_read: false
                }, {
                    is_read: true
                })
            } else {
                await this.main_repository.updateCondition({
                    userId: user?._id,
                    _id: body.id,
                    is_read: false
                }, {
                    is_read: true
                })
            }
            return true
        } catch (error) {
            return false
        }
    }
}
