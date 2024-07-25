import {
	IsBoolean,
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsString,
	MaxLength,
	MinLength
} from 'class-validator';
import { ObjectId } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';

export class CreateCurencyDto {
	@IsNotEmpty()
	@IsString()
	@MaxLength(50)
	name: string;

	@IsNotEmpty()
	@IsString()
	slug: string;

	@IsNotEmpty()
	@IsString()
	icon: string;

	@IsNotEmpty()
	@IsString()
	symbol: string;

	@IsNotEmpty()
	@IsNumber()
	buy: number;

	@IsNotEmpty()
	@IsNumber()
	sell: number;

	@IsNotEmpty()
	@IsNumber()
	transfer: number;

	@IsNotEmpty()
	@IsBoolean()
	is_default: boolean;
}
