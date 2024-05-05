import { User } from '@modules/users/entities/user.entity';
import {
	IsNotEmpty,
	IsOptional,
	MaxLength,
	MinLength
} from 'class-validator';
import { IdMongodb } from '@modules/shared/types/common.type';

export class CreateVendorDto {
	@IsNotEmpty()
	@MaxLength(50)
	name: string;

	@IsOptional()
	@MinLength(50)
	slug?: string;

	@IsOptional()
	content?: string;

	@IsOptional()
	description?: string;

	@IsOptional()
	author?: IdMongodb;
}
