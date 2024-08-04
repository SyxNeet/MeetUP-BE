
import { Gift } from "@modules/shared/entities/gift.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
const { htmlToText } = require('html-to-text');

export class ResGiftByTourId {
    id: IdMongodb;
    name: string;
    description: string;
    content: string;
    created_at: Date;
    updated_at: Date;
    price: number
    symbol: string
    images: any[];

    constructor(tour: Gift, lang: string, default_lang: string, other: any) {
        const { curency } = other
        const transfer = (curency?.transfer ? curency?.transfer : 1)
        this.id = tour._id;
        let content_detail_lang: any = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        } else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
        this.images = tour.images.map((item: any) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type
            }
        });
        this.name = content_detail_lang?.name;
        this.description = content_detail_lang?.description;
        this.created_at = tour.created_at;
        this.updated_at = tour.updated_at;
        this.price = tour.price * transfer;
        this.description = htmlToText(content_detail_lang?.description, {
            wordwrap: 130
        });
        this.content = content_detail_lang?.description;
        this.symbol = curency?.symbol ? curency?.symbol : "$"
    }
}
