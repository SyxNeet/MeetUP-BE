import { CreateUserDto } from './create-user.dto';
import { GENDER } from '@modules/shared/entities/user.entity';
declare const UpdateUserDto_base: import("@nestjs/common").Type<Partial<Omit<CreateUserDto, "username" | "email" | "password">>>;
export declare class UpdateUserDto extends UpdateUserDto_base {
    phone_number?: string;
    date_of_birth?: Date;
    gender?: GENDER;
    headline?: string;
}
export declare class UpdateStudentCardDto {
    student_card_front: string;
    student_card_back: string;
}
export {};
