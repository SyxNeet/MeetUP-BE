import { IdMongodb } from "@modules/shared/types/common.type";
import { Tour } from "@modules/shared/entities/tour.entity";
export declare class ResTourStyleList {
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;
    location_go: any;
    destination: any;
    max_client: number;
    min_client: number;
    numberOfDays: number;
    numberOfNights: number;
    lang: string[];
    images: any[];
    weather: any;
    shortVideo: any[];
    travel_type: any[];
    cat: any;
    rate: number;
    countReview: number;
    price: number;
    salePrice: number;
    symbol: string;
    bookmark: boolean;
    gift: object[];
    subtitle: object[];
    constructor(tour: Tour, lang: string, default_lang: string, extend: any);
}
