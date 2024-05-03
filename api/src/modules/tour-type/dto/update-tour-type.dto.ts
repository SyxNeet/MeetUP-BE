import { OmitType, PartialType } from '@nestjs/swagger';
import {
	IsDateString,
	IsEnum,
	IsOptional,
	IsPhoneNumber,
	MaxLength,
} from 'class-validator';
import { CreateTourTypeDto } from './create-tour-type.dto';

export class UpdateTourTypeDto extends PartialType(
	OmitType(CreateTourTypeDto, [] as const),
) {

}

export class UpdateStudentCardDto {
	student_card_front: string;

	student_card_back: string;
}
