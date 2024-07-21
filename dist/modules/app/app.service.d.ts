/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose" />
/// <reference types="mongoose/types/inferschematype" />
/// <reference types="mongoose/types/inferrawdoctype" />
import { CurencyService } from '@modules/curency/curency.service';
import { LangService } from '@modules/langs/lang.service';
import { Cache } from 'cache-manager';
export declare class AppService {
    private readonly curency_service;
    private readonly lang_service;
    private cacheService;
    constructor(curency_service: CurencyService, lang_service: LangService, cacheService: Cache);
    getAppConfig(): Promise<{
        in_review: boolean;
        curency: {
            id: string | import("mongoose").Schema.Types.ObjectId;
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
            id: string | import("mongoose").Schema.Types.ObjectId;
            slug: string;
            name: string;
            icon: string;
            is_default: boolean;
        }[];
    }>;
    getHome(): Promise<any>;
    getHomeTour(): Promise<any>;
}
