import { User } from '@modules/users/entities/user.entity';
export declare class CreateFlashCardDto {
    vocabulary: string;
    image: string;
    definition: string;
    meaning: string;
    examples?: string[];
    pronunciation: string;
    user?: User;
}
