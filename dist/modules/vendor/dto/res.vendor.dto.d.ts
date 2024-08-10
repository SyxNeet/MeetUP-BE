import { Vendor } from "../entities/vendor.entity";
import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResVendorDto {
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
    constructor(data: Vendor, lang: string, default_lang: string);
}
export declare class ResVendorListDto {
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
    constructor(data: Record<string, any>);
}
