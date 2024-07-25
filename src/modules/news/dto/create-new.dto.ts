import { Files } from '@modules/files/entities/files.entity';
import { Category } from '@modules/shared/entities/categories.entity';
import {
	IsArray,
	IsBoolean,
	IsDate,
	IsNotEmpty,
	IsNumber,
	IsObject,
	IsOptional,
	IsString
} from 'class-validator';

export class CreateNewDto {
	@IsNotEmpty()
	@IsObject()
	images: Files;

	@IsNotEmpty()
	@IsString()
	name: string

	@IsNotEmpty()
	@IsString()
	description: string

	@IsNotEmpty()
	@IsBoolean()
	isFullDay: boolean

	@IsNotEmpty()
	@IsString()
	timeStart: string

	@IsNotEmpty()
	@IsString()
	timeEnd: string

	@IsOptional()
	@IsArray()
	locationId: Location[]

	@IsNotEmpty()
	@IsObject()
	categoryId: Category

	@IsNotEmpty()
	@IsBoolean()
	is_active: boolean
}
