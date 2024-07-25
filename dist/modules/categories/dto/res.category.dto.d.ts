import { Category } from "@modules/shared/entities/categories.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResCategoryItem {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;
    constructor(data: Category, lang: string, default_lang: string, extend?: any);
}
