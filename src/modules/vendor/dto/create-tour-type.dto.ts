import {
	IsEmail,
	IsNotEmpty,
	IsObject,
	IsOptional,
	IsString,
	IsStrongPassword,
	Matches,
	MaxLength,
	MinLength
} from 'class-validator';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Files } from '@modules/files/entities/files.entity';

export class CreateVendorDto {
	@IsNotEmpty()
	@MaxLength(50)
	name: string;

	@IsOptional()
	@IsString()
	password?: string;

	@IsOptional()
	@MinLength(50)
	slug?: string;

	@IsOptional()
	content?: string;

	@IsOptional()
	description?: string;

	@IsOptional()
	author?: IdMongodb;

	@IsOptional()
	@IsObject()
	avatar?: Files;

	@IsNotEmpty()
	@IsEmail()
	email: string;

	@IsNotEmpty()
	@IsString()
	representative: string;

	@IsNotEmpty()
	@IsString()
	companyName: string;

	@IsOptional()
	@IsObject()
	hotline: Record<string, string>;

	@IsOptional()
    @IsString()
    @Matches(/^\+[1-9]\d{1,14}$/)
	phone: string;

	@IsOptional()
    @IsString()
    @Matches(/^\+[1-9]\d{1,14}$/)
	whatsapp: string;

	@IsNotEmpty()
	@IsString()
	code: string;
}
