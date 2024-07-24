import { Files } from '@modules/files/entities/files.entity';
export declare class CreateGiftDto {
    images: Files[];
    name: string;
    description: string;
    price: number;
    tourId: Record<string, string>[];
    locationId: Record<string, string>[];
}
