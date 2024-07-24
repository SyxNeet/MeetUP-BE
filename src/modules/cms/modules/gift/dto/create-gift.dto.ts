import { Files } from '@modules/files/entities/files.entity';
import {
	IsArray,
	IsNotEmpty,
	IsNumber,
	IsObject,
	IsOptional,
	IsString
} from 'class-validator';

export class CreateGiftDto {
	@IsOptional()
	@IsArray()
	images: Files[];

	@IsNotEmpty()
	@IsString()
	name: string

	@IsNotEmpty()
	@IsString()
	description: string

	@IsNotEmpty()
	@IsNumber()
	price: number

	@IsNotEmpty()
	@IsArray()
	tourId: Record<string, string>[];

	@IsNotEmpty()
	@IsArray()
	locationId: Record<string, string>[];
}
