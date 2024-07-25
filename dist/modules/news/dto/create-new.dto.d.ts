import { Files } from '@modules/files/entities/files.entity';
import { Category } from '@modules/shared/entities/categories.entity';
export declare class CreateNewDto {
    images: Files;
    name: string;
    description: string;
    isFullDay: boolean;
    timeStart: string;
    timeEnd: string;
    locationId: Location[];
    categoryId: Category;
    is_active: boolean;
}
