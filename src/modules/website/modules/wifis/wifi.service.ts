import { CurencyService } from '@modules/curency/curency.service';
import { WifiRepositoryInterface } from '@modules/shared/interfaces/wifi.interface';
import { IdMongodb } from '@modules/shared/types/common.type';
import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { I18nContext } from 'nestjs-i18n';
import { ResGiftByTourId } from '../gifts/dto/res.gift';
import { GetTourGiftDto } from '../tours/dto/req.tourgift.dto';
import { ResAppLocation } from './dto/res.wifi.dto';

@Injectable()
export class AppWifiService {
    constructor(
        @Inject('WifiRepositoryInterface')
        private readonly main_repository: WifiRepositoryInterface,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

    async getCode(query) {
        const provider_wifi = await this.main_repository.findOneByCondition({
            name: query.name
        })
        if (provider_wifi) {
            return provider_wifi.vendorId;
        } else {
            throw new NotFoundException();
        }
    }
}
