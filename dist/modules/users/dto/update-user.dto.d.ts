import { GENDER } from '../entities/user.entity';
import { CreateUserDto } from './create-user.dto';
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
