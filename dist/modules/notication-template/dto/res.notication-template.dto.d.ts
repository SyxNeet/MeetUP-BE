import { NoticationTemplate } from "@modules/shared/entities/notication-template.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResNoticationTemplateItem {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;
    constructor(data: NoticationTemplate, lang: string, default_lang: string, extend?: any);
}
