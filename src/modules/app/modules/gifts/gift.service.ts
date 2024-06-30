import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { ConfigService } from '@nestjs/config';
import { I18nContext } from 'nestjs-i18n';
import { SpecialRepositoryInterface } from '@modules/specials/interfaces/special.interface';

@Injectable()
export class AppSpecialService {
    constructor(
        @Inject('SpecialRepositoryInterface')
        private readonly main_repository: SpecialRepositoryInterface,
        private readonly configService: ConfigService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

    
}
