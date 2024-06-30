import { Location } from "@modules/shared/entities/location.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResAppLocation {
    id: IdMongodb;
    name: string;
    images: undefined | object;
    travelTypeList: any;
    gift: number;
    constructor(item: Location, lang: string, default_lang: string, other?: any);
}
