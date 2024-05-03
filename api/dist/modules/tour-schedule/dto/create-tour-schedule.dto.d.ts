import { IdMongodb } from '@modules/shared/types/common.type';
export declare class CreateTourScheduleDto {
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
