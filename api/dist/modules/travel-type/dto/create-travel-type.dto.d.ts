import { IdMongodb } from '@modules/shared/types/common.type';
export declare class CreateTravelTypeDto {
    name: string;
    slug?: string;
    content?: string;
    description?: string;
    author?: IdMongodb;
}
