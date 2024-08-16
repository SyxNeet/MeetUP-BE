import { Files } from '@modules/files/entities/files.entity';
import { User } from '@modules/shared/entities/user.entity';
import { Transform } from 'class-transformer';
import {
	IsArray,
	IsBoolean,
	IsDate,
	IsNotEmpty,
	IsObject,
	IsOptional,
	IsString,
	ValidateIf
} from 'class-validator';

export class CreateNoticationTemplateDto {
	@IsOptional()
	@IsObject()
	images?: Files;

	@IsNotEmpty()
	@IsString()
	name: string

	@ValidateIf(item => item.is_now == false, { always: true })
	@IsNotEmpty()
	@IsDate()
	@Transform(({ value }) => {
		return value ? new Date(value) : null;
	})
	timeSend: string

	@IsNotEmpty()
	@IsString()
	description: string

	@IsOptional()
	@IsArray()
	userId?: User[]

	@IsNotEmpty()
	@IsBoolean()
	is_full: boolean

	@IsNotEmpty()
	@IsBoolean()
	is_now: boolean
}
