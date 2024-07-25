import { Files } from '@modules/files/entities/files.entity';
export declare class CreateCategoryDto {
    images?: Files;
    name: string;
    map: string[];
    lat: number;
    long: number;
}
