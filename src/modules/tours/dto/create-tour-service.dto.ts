import { User } from '@modules/users/entities/user.entity';
import {
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsString,
	MaxLength,
	MinLength
} from 'class-validator';
import { ObjectId } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';

export class CreateTourServiceDto {
	@IsOptional()
	@IsString()
	id?: IdMongodb;

	@IsNotEmpty()
	@IsString()
	@MaxLength(50)
	name: string;

	@IsNotEmpty()
	@IsString()
	@MaxLength(50)
	unit: string;

	@IsNotEmpty()
	@IsNumber()
	price: number;
}
