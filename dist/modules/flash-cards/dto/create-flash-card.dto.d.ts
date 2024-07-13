import { User } from '@modules/shared/entities/user.entity';
export declare class CreateFlashCardDto {
    vocabulary: string;
    image: string;
    definition: string;
    meaning: string;
    examples?: string[];
    pronunciation: string;
    user?: User;
}
