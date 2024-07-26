import { Files } from "@modules/files/entities/files.entity";
import { Notication } from "@modules/shared/entities/notication.entity";
import { User } from "@modules/shared/entities/user.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResNoticationItem {
    _id: IdMongodb;
    id: IdMongodb;
    title: string;
    content: string;
    images: Files;
    is_read: boolean;
    is_status: boolean;
    created_at: Date;
    updated_at: Date;
    userId: User;
    constructor(data: Notication, lang: string, default_lang: string, extend?: any);
}
