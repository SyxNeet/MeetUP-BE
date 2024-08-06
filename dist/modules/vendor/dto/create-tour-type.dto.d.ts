import { IdMongodb } from '@modules/shared/types/common.type';
import { Files } from '@modules/files/entities/files.entity';
export declare class CreateVendorDto {
    name: string;
    password?: string;
    slug?: string;
    content?: string;
    description?: string;
    author?: IdMongodb;
    avatar?: Files;
    email: string;
    representative: string;
    companyName: string;
    hotline: Record<string, string>;
    phone: string;
    whatsapp: string;
    code: string;
}
