import { User } from '@modules/users/entities/user.entity';
import {
	IsArray,
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsString,
	MaxLength,
	Min,
	MinLength
} from 'class-validator';
import { ObjectId } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';


class CreateTourPriceChildrenDto {
	@IsNotEmpty()
	@IsNumber()
	@Min(0)
	number: number;

	@IsNotEmpty()
	@IsNumber()
	@Min(0)
	price: number;
}

export class CreateTourPriceDto {
	@IsOptional()
	@IsString()
	id?: IdMongodb;

	@IsNotEmpty()
	@IsString()
	@MaxLength(50)
	name: string;

	@IsNotEmpty()
	@IsNumber()
	price: number;

	@IsOptional()
	@IsArray()
	children: CreateTourPriceChildrenDto[];
}
