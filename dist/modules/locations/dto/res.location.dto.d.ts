import { Location } from "@modules/shared/entities/location.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResLocationItem {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;
    constructor(data: Location, lang: string, default_lang: string, extend?: any);
}
