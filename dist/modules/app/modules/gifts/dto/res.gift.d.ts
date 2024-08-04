import { Gift } from "@modules/shared/entities/gift.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResGiftByTourId {
    id: IdMongodb;
    name: string;
    description: string;
    content: string;
    created_at: Date;
    updated_at: Date;
    price: number;
    symbol: string;
    images: any[];
    constructor(tour: Gift, lang: string, default_lang: string, other: any);
}
