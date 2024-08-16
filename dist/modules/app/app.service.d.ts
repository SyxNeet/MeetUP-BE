import { CurencyService } from '@modules/curency/curency.service';
import { LangService } from '@modules/langs/lang.service';
import { SettingService } from '@modules/setting/setting.service';
import { Cache } from 'cache-manager';
export declare class AppService {
    private readonly curency_service;
    private readonly lang_service;
    private readonly settingService;
    private cacheService;
    constructor(curency_service: CurencyService, lang_service: LangService, settingService: SettingService, cacheService: Cache);
    getAppConfig(): Promise<{
        in_review: boolean;
        curency: {
            id: import("../shared/types/common.type").IdMongodb;
            slug: string;
            name: string;
            is_default: boolean;
            transfer: number;
            buy: number;
            sell: number;
            icon: string;
            symbol: string;
        }[];
        langs: {
            id: import("../shared/types/common.type").IdMongodb;
            slug: string;
            name: string;
            icon: string;
            is_default: boolean;
        }[];
    }>;
    getHome(): Promise<any>;
    getHomeTour(): Promise<any>;
}
