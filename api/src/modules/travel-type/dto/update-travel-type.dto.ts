import { OmitType, PartialType } from '@nestjs/swagger';
import {
	IsDateString,
	IsEnum,
	IsOptional,
	IsPhoneNumber,
	MaxLength,
} from 'class-validator';
import { CreateTravelTypeDto } from './create-travel-type.dto';

export class UpdateTravelTypeDto extends PartialType(
	OmitType(CreateTravelTypeDto, [] as const),
) {

}
