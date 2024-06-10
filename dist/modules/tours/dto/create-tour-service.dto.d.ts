import { IdMongodb } from '@modules/shared/types/common.type';
export declare class CreateTourServiceDto {
    id?: IdMongodb;
    name: string;
    unit: string;
    price: number;
}
