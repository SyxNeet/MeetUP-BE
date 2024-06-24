import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { ConfigService } from '@nestjs/config';
import { I18nContext } from 'nestjs-i18n';
import { SpecialRepositoryInterface } from '@modules/specials/interfaces/special.interface';
import { ResAppSpecial } from './dto/res.special.dto';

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

    async serviceGetSpecialByLocation(id, query, user) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let reSearch: any = {
            locationId: id,
        }
        let options: any = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        }
        const data = await this.main_repository.findAll(reSearch, null, options)

        return {
            count: data.count,
            items: data.items.map(item => new ResAppSpecial(item, lang, default_lang)),
        }
    }
}
