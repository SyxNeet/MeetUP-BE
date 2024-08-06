import { EmailTemplate } from "@modules/shared/entities/email-template.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResEmailTemplateItem {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;
    constructor(data: EmailTemplate, lang: string, default_lang: string, extend?: any);
}
