import { User } from '@modules/users/entities/user.entity';
import {
	IsNotEmpty,
	IsOptional,
	MaxLength,
	MinLength
} from 'class-validator';
import { ObjectId } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';

export class CreateTourHighlightDto {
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
	images?: string[];

	@IsOptional()
	accommodation: string;

	@IsOptional()
	transport: string[];

	@IsOptional()
	activities: string[];
	
	@IsOptional()
	author?: IdMongodb;
}
