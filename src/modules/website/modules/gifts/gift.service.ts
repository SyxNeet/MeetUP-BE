import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { ConfigService } from '@nestjs/config';
import { I18nContext } from 'nestjs-i18n';
import { SpecialRepositoryInterface } from '@modules/specials/interfaces/special.interface';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { CurencyService } from '@modules/curency/curency.service';
import { ResGiftByTourId } from './dto/res.gift';
import { SearchGiftFilterDto } from './dto/req.filter';
import { RelatedDto } from '@modules/app/dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { WebTourService } from '../tours/tour.service';

@Injectable()
export class AppGiftService {
    constructor(
        @Inject('GiftRepositoryInterface')
        private readonly main_repository: GiftRepositoryInterface,
        private readonly configService: ConfigService,
        private readonly curency_service: CurencyService,
        private readonly tour_service: WebTourService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

    async getGiftFilter(query: SearchGiftFilterDto, other) {
        const { curency, user } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, ...filter } = query;
        let reSearch: any = {
        }
        if (query?.locationId) {
            reSearch.locationId = query?.locationId
        }
        let options: any = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
            sort: {
                updated_at: -1,
            }
        }

        const data = await this.main_repository.findAll(reSearch, null, options)
        return {
            count: data.count,
            items: data.items.map(i => new ResGiftByTourId(i, lang, default_lang, {
                curency: curency_setting,
            })),
        }
    }

    async serviceGetTourByGift(id: IdMongodb, query: RelatedDto, other) {
        const { curency, user } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { limit, ...filter } = query;
        const data = await this.main_repository.findOneById(id)
        let listTour:any = [];
        for await(const item of data?.tourId) {
            const content = await this.tour_service.genContent(item as any, {
                curency,
                user
            });
            listTour.push(content)
        }
        return {
            count: data?.tourId ? data?.tourId.length : 0,
            data: listTour
        }
    }
}
