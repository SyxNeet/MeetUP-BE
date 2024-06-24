import { ImageDtoType } from "@modules/shared/dto/image.dto";
import { Special } from "@modules/shared/entities/special.entity";
import { IdMongodb } from "@modules/shared/types/common.type";

export class ResAppSpecial {
    id: IdMongodb;
    name: string;
    images: undefined | object;


    constructor(item: Special, lang: string, default_lang: string) {
        this.id = item._id;
        let content_detail_lang: any = {};
        if (lang == default_lang) {
            content_detail_lang = item?.content.hasOwnProperty(`${lang}`) ? item?.content[`${lang}`] : {};
        } else {
            content_detail_lang = item?.content.hasOwnProperty(`${lang}`) ? item?.content[`${lang}`] : item?.content[`${default_lang}`];
        }
        this.name = content_detail_lang.name
        this.images = item?.images ? new ImageDtoType(item?.images) : null;
    }
}
