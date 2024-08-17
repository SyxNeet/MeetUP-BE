import { IdMongodb } from "@modules/shared/types/common.type";
import { User } from "@modules/shared/entities/user.entity";
import { Curency } from "@modules/curency/entities/curency.entity";
import { Lang } from "@modules/langs/entities/lang.entity";
import { Vendor } from "@modules/vendor/entities/vendor.entity";
export declare class ResuserDto {
    _id: IdMongodb;
    id: IdMongodb;
    created_at: Date;
    updated_at: Date;
    first_login: boolean;
    localtion: boolean;
    notication: boolean;
    isFirstOrder: boolean;
    email: string;
    name: string;
    address: any[];
    is_active: string;
    username: string;
    phone: string;
    curency: Curency;
    lang: Lang;
    provider_code: Vendor;
    whatsapp_contact: string;
    constructor(data: User);
}
