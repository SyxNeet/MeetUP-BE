import { Gift } from "@modules/shared/entities/gift.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
import { ImageDtoType } from "@modules/shared/dto/image.dto";
import { User } from "@modules/shared/entities/user.entity";
import { Curency } from "@modules/curency/entities/curency.entity";
import { Lang } from "@modules/langs/entities/lang.entity";
import { Vendor } from "@modules/vendor/entities/vendor.entity";

export class ResuserDto {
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
    address: any[]
    is_active: string;
    username: string;
    phone: string;
    curency: Curency;
    lang: Lang;
    provider_code: Vendor;
    whatsapp_contact: string;



    constructor(data: User) {
        this.id = data?._id;
        this._id = data?._id;
        this.name = data?.name;
        this.created_at = data?.created_at;
        this.updated_at = data?.updated_at;
        this.first_login = data?.first_login;
        this.localtion = data?.localtion;
        this.notication = data?.notication;
        this.isFirstOrder = data?.isFirstOrder;
        this.email = data?.email;
        this.address = data?.address;
        this.is_active = data?.is_active;
        this.curency = data?.curency;
        this.lang = data?.lang;
        this.provider_code = data?.provider_code;
        this.whatsapp_contact = data?.whatsapp_contact;
    }
}
