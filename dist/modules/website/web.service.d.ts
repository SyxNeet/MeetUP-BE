import { CurencyService } from '@modules/curency/curency.service';
import { LangService } from '@modules/langs/lang.service';
import { Cache } from 'cache-manager';
export declare class WebService {
    private readonly curency_service;
    private readonly lang_service;
    private cacheService;
    constructor(curency_service: CurencyService, lang_service: LangService, cacheService: Cache);
}
