import { Special } from "@modules/shared/entities/special.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResAppSpecial {
    id: IdMongodb;
    name: string;
    images: undefined | object;
    constructor(item: Special, lang: string, default_lang: string);
}
