import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResWifiTourItem {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;
    constructor(data: any, lang: string, default_lang: string, extend?: any);
}
