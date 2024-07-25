import { IdMongodb } from "@modules/shared/types/common.type";
import { Curency } from "../entities/curency.entity";

export class ResCurencyItem {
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

    constructor(data: Curency) {
        this._id = data._id
        this.id = data._id
        this.name = data.name
        this.buy = data.buy
        this.sell = data.sell
        this.transfer = data.transfer
        this.icon = data.icon
        this.symbol = data.symbol
        this.slug = data.slug
        this.is_default = data.is_default
        this.created_at = data.created_at
        this.updated_at = data.updated_at
    }
}