import {
	IsArray,
	IsBooleanString,
	IsEnum,
	IsNotEmpty,
	IsNumber,
	IsObject,
	IsOptional,
	IsString,
	MaxLength,
} from 'class-validator';
import { User } from '@modules/users/entities/user.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Files } from '@modules/files/entities/files.entity';

export class CreateLocationDto {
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
