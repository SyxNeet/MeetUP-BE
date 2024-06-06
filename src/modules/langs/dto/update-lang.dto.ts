import { OmitType, PartialType } from '@nestjs/swagger';
import {
	IsDateString,
	IsEnum,
	IsOptional,
	IsPhoneNumber,
	MaxLength,
} from 'class-validator';
import { CreateLangDto } from './create-lang.dto';

export class UpdateLangDto extends PartialType(
	OmitType(CreateLangDto, [] as const),
) {

}
