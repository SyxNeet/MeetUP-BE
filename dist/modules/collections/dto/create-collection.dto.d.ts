import { COLLECTION_LEVEL } from '../entities/collection.entity';
import { User } from '@modules/shared/entities/user.entity';
export declare class CreateCollectionDto {
    name: string;
    description: string;
    level: COLLECTION_LEVEL;
    image: string;
    is_public: boolean;
    user?: User;
}
