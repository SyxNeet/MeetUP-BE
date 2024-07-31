import { Location } from "@modules/shared/entities/location.entity";
import { ImageDtoType } from "@modules/shared/dto/image.dto";
import { IdMongodb } from "@modules/shared/types/common.type";
import { Tour } from "@modules/shared/entities/tour.entity";

export class ResAppLocation {
    id: IdMongodb;
    name: string;
    images: undefined | object;
    travelTypeList: any;
    gift: number;


    constructor(item: Location, lang: string, default_lang: string, other?: any) {
        this.id = item._id;
        let content_detail_lang: any = {};
        if (lang == default_lang) {
            content_detail_lang = item?.content.hasOwnProperty(`${lang}`) ? item?.content[`${lang}`] : {};
        } else {
            content_detail_lang = item?.content.hasOwnProperty(`${lang}`) ? item?.content[`${lang}`] : item?.content[`${default_lang}`];
        }
        this.name = content_detail_lang.name
        this.images = item?.images ? new ImageDtoType(item?.images) : null;
        this.travelTypeList = item?.travelTypeList;
        this.gift = other?.gift || 0
    }
}

