import {
	ArrayMinSize,
	IsArray,
	IsEnum,
	IsNotEmpty,
	IsNumberString,
	IsOptional,
	IsPostalCode,
	IsString,
	MaxLength,
	MinLength,
	ValidateNested,
} from 'class-validator';
import { IdMongodb, LANGUAGES } from '@modules/shared/types/common.type';

export class CreateTourContentDto {
	@IsNotEmpty()
	@IsString()
	name: string;

	@IsOptional()
	@IsString()
	@IsEnum(LANGUAGES)
	lang?: LANGUAGES;

	@IsNotEmpty()
	@IsString()
	description: string;

	@IsNotEmpty()
	@IsString()
	content: string;

	@IsOptional()
	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	highlight?: string[];
}
