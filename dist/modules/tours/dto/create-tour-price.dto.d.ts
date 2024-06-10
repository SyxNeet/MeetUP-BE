import { IdMongodb } from '@modules/shared/types/common.type';
declare class CreateTourPriceChildrenDto {
    number: number;
    price: number;
}
export declare class CreateTourPriceDto {
    id?: IdMongodb;
    name: string;
    price: number;
    children: CreateTourPriceChildrenDto[];
}
export {};
