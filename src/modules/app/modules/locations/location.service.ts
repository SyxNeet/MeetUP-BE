import { LocationRepositoryInterface } from '@modules/locations/interfaces/location.interface';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { ResAppLocation } from './dto/res.location.dto';
import { ConfigService } from '@nestjs/config';
import { I18nContext } from 'nestjs-i18n';

@Injectable()
export class AppLocationService {
    constructor(
        @Inject('LocationRepositoryInterface')
        private readonly main_repository: LocationRepositoryInterface,
        private readonly configService: ConfigService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

    async serviceGetLocation(query, user) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let reSearch: any = {
            is_active: "approved"
        }
        let options: any = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        }
        const data = await this.main_repository.findAll(reSearch, null, options)

        return {
            count: data.count,
            items: data.items.map(item => new ResAppLocation(item, lang, default_lang)),
        }
    }
}
