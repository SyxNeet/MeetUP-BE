import { Files } from '@modules/files/entities/files.entity';
export declare class CreateLocationDto {
    images?: Files;
    name: string;
    map: string[];
    lat: number;
    long: number;
}
