import { OmitType, PartialType } from '@nestjs/swagger';
import {
	IsDateString,
	IsEnum,
	IsOptional,
	IsPhoneNumber,
	MaxLength,
} from 'class-validator';
import { CreateCurencyDto } from './create-curency.dto';

export class UpdateCurencyDto extends PartialType(
	OmitType(CreateCurencyDto, [] as const),
) {

}
