import { Files } from '@modules/files/entities/files.entity';
import {
	IsNotEmpty,
	IsNumber,
	IsObject,
	IsOptional,
	IsString
} from 'class-validator';

export class CreateCategoryDto {
	@IsOptional()
	@IsObject()
	images?: Files;

	@IsNotEmpty()
	@IsString()
	name: string

	@IsNotEmpty()
	@IsObject()
	map: string[];

	@IsNotEmpty()
	@IsNumber()
	lat: number

	@IsNotEmpty()
	@IsNumber()
	long: number
}
