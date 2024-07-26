import { NoticationTemplate } from "@modules/shared/entities/notication-template.entity";
import { IdMongodb } from "@modules/shared/types/common.type";

export class ResNoticationTemplateItem {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;

    constructor(data: NoticationTemplate, lang: string, default_lang: string, extend?: any) {
        this._id = data._id
        this.id = data._id
        let content_detail_lang: any = {};
        if (lang == default_lang) {
            content_detail_lang = data?.content.hasOwnProperty(`${lang}`) ? data?.content[`${lang}`] : {};
        } else {
            content_detail_lang = data?.content.hasOwnProperty(`${lang}`) ? data?.content[`${lang}`] : data?.content[`${default_lang}`];
        }
        this.name = content_detail_lang.name
        this.created_at = data.created_at
        this.updated_at = data.updated_at
    }
}