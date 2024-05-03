import { CreateTourTypeDto } from './create-travel-type.dto';
declare const UpdateTourTypeDto_base: import("@nestjs/common").Type<Partial<Omit<CreateTourTypeDto, never>>>;
export declare class UpdateTourTypeDto extends UpdateTourTypeDto_base {
}
export declare class UpdateStudentCardDto {
    student_card_front: string;
    student_card_back: string;
}
export {};
