import { User } from '@modules/users/entities/user.entity';
import {
	IsNotEmpty,
	IsOptional,
	IsString,
	MaxLength,
	MinLength
} from 'class-validator';
import { ObjectId } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';

export class CreateTourScheduleDto {
	@IsOptional()
	id?: IdMongodb;

	@IsNotEmpty()
	@MaxLength(50)
	name: string;

	@IsNotEmpty()
	@IsString()
	@MaxLength(50)
	time: string;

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
	hotel: string[];
}
