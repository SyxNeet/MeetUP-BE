import { User } from '@modules/users/entities/user.entity';
export declare class CreateTourTypeDto {
    name: string;
    slug?: string;
    content?: string;
    description?: string;
    author?: User;
}
