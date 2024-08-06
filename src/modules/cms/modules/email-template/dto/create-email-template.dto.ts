import { Files } from '@modules/files/entities/files.entity';
import { User } from '@modules/shared/entities/user.entity';
import { LANGUAGES } from '@modules/shared/types/common.type';
import { Transform } from 'class-transformer';
import {
	ArrayMinSize,
	IsArray,
	IsBoolean,
	IsDate,
	IsEmail,
	IsEnum,
	IsNotEmpty,
	IsNumber,
	IsObject,
	IsOptional,
	IsString,
	IsStrongPassword,
	MaxLength
} from 'class-validator';

export class CreateEmailTemplateDto {
	@IsNotEmpty()
	@IsString()
	name: string

	@IsNotEmpty()
	@IsString()
	key: string

	@IsNotEmpty()
	@IsString()
	content: string

	@IsOptional()
	@IsString()
	is_status: string
}
