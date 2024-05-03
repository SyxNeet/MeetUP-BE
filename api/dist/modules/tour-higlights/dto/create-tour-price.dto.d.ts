import { IdMongodb } from 'src/types/common.type';
export declare class CreateTourPriceDto {
    name: string;
    slug?: string;
    content?: string;
    description?: string;
    images?: string[];
    accommodation: string;
    transport: string[];
    activities: string[];
    author?: IdMongodb;
}
