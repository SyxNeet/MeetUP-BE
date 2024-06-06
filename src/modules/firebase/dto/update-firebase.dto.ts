import { OmitType, PartialType } from '@nestjs/swagger';
import {
	IsDateString,
	IsEnum,
	IsOptional,
	IsPhoneNumber,
	MaxLength,
} from 'class-validator';
import { CreateFirebaseTokenDto } from './create-firebase.dto';

export class UpdateFirebaseTokenDto extends PartialType(
	OmitType(CreateFirebaseTokenDto, [] as const),
) {

}
