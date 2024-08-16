import { Setting } from "@modules/shared/entities/setting.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResSettingItem {
    _id: IdMongodb;
    id: IdMongodb;
    data: Record<string, any>[];
    created_at: Date;
    updated_at: Date;
    constructor(data: Setting, lang: string, default_lang: string, extend?: any);
}
