import { Gift } from "@modules/shared/entities/gift.entity";

export class ResGiftInListTour {
    name: string;

    constructor(tour: Gift, lang: string, default_lang: string) {

        let content_detail_lang: any = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        } else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
        this.name = content_detail_lang?.name;
    }
}
