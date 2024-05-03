import { IdMongodb } from 'src/types/common.type';
export declare class CreateTourTypeDto {
    name: string;
    slug?: string;
    content?: string;
    description?: string;
    author?: IdMongodb;
}
