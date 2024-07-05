import {
	IsArray,
	IsBooleanString,
	IsEnum,
	IsNotEmpty,
	IsOptional,
	IsString,
	MaxLength,
} from 'class-validator';
import { User } from '@modules/users/entities/user.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Files } from '@modules/files/entities/files.entity';

export class CreateLocationDto {
	@IsOptional()
	@IsArray()
	images?: Files[];

	@IsNotEmpty()
	@IsString()
	name: string

	@IsNotEmpty()
	@IsString()
	location: string
}
