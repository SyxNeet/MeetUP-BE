import { New } from "@modules/shared/entities/new.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResNewItem {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;
    constructor(data: New, lang: string, default_lang: string, extend?: any);
}
