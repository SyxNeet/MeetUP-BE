import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';

@Injectable()
export class AppDefaultService {
    constructor(
        private readonly configService: ConfigService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

}
