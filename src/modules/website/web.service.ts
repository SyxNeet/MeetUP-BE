import { CurencyService } from '@modules/curency/curency.service';
import { LangService } from '@modules/langs/lang.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';

@Injectable()
export class WebService {
  constructor(
    private readonly curency_service: CurencyService,
    private readonly lang_service: LangService,
    @Inject(CACHE_MANAGER)
    private cacheService: Cache,
  ) { }


}
