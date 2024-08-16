import { Setting } from "@modules/shared/entities/setting.entity";
import { IdMongodb } from "@modules/shared/types/common.type";

export class ResSettingItem {
    _id: IdMongodb;
    id: IdMongodb;
    data: Record<string, any>[];
    created_at: Date;
    updated_at: Date;

    constructor(data: Setting, lang: string, default_lang: string, extend?: any) {
        this._id = data._id
        this.id = data._id
        this.data = data.data
        this.created_at = data.created_at
        this.updated_at = data.updated_at
    }
}