import { Files } from '@modules/files/entities/files.entity';
import { User } from '@modules/shared/entities/user.entity';
export declare class CreateNoticationTemplateDto {
    images?: Files;
    name: string;
    description: string;
    timeSend: string;
    userId?: User[];
    is_full: boolean;
}
