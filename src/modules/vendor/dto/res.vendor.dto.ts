import { Gift } from "@modules/shared/entities/gift.entity";
import { Vendor } from "../entities/vendor.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
import { ImageDtoType } from "@modules/shared/dto/image.dto";

export class ResVendorDto {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    phone: string;
    email: string;
    is_active: string;
    is_verify: string;
    whatsapp: string;
    code: string;
    avatar?: object | null;
    companyName: string;
    representative: string;
    hotline: Record<string, string>;

    constructor(data: Vendor, lang: string, default_lang: string) {
        this.id = data?._id;
        this._id = data?._id;
        this.name = data?.name;
        this.phone = data?.phone;
        this.email = data?.email;
        this.is_active = data?.is_active;
        this.is_verify = data?.is_verify;
        this.whatsapp = data?.whatsapp;
        this.code = data?.code;
        this.avatar = data?.avatar ? new ImageDtoType(data?.avatar) : null;
        this.companyName = data?.companyName;
        this.representative = data?.representative;
        this.hotline = data?.hotline;
    }
}


export class ResVendorListDto {
    _id: IdMongodb;
    id: IdMongodb;
    name: string;
    phone: string;
    email: string;
    is_active: string;
    is_verify: string;
    whatsapp: string;
    code: string;
    avatar?: object | null;
    companyName: string;
    representative: string;
    hotline: Record<string, string>;
    revenue: Record<string, string>;

    constructor(data: Record<string, any>) {
        this.id = data?._id;
        this._id = data?._id;
        this.name = data?.name;
        this.phone = data?.phone;
        this.email = data?.email;
        this.is_active = data?.is_active;
        this.is_verify = data?.is_verify;
        this.whatsapp = data?.whatsapp;
        this.code = data?.code;
        this.avatar = data?.avatar ? new ImageDtoType(data?.avatar) : null;
        this.companyName = data?.companyName;
        this.representative = data?.representative;
        this.hotline = data?.hotline;
        this.revenue = data?.revenue
    }
}

