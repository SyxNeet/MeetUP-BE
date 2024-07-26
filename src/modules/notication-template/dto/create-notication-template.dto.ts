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

export class CreateNoticationTemplateDto {
	@IsOptional()
	@IsObject()
	images?: Files;

	@IsNotEmpty()
	@IsString()
	name: string

	@IsNotEmpty()
	@IsString()
	description: string

	@IsNotEmpty()
	@IsDate()
	@Transform(({ value }) => {
        return new Date(value);
    })
	timeSend: string

	@IsOptional()
	@IsArray()
	userId?: User[]
	
	@IsNotEmpty()
	@IsBoolean()
	is_full: boolean
}
