import { OmitType, PartialType } from '@nestjs/swagger';
import {
	IsDateString,
	IsEnum,
	IsOptional,
	IsPhoneNumber,
	MaxLength,
} from 'class-validator';
import { CreateTourScheduleDto } from './create-tour-schedule.dto';

export class UpdateTourScheduleDto extends PartialType(
	OmitType(CreateTourScheduleDto, [] as const),
) {

}
