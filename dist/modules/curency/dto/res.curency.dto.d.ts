import { IdMongodb } from "@modules/shared/types/common.type";
import { Curency } from "../entities/curency.entity";
export declare class ResCurencyItem {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;
    is_default: boolean;
    buy: number;
    sell: number;
    transfer: number;
    icon: string;
    symbol: string;
    slug: string;
    constructor(data: Curency);
}
