import { User } from '@modules/users/entities/user.entity';
import {
	IsArray,
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsString,
	MaxLength,
	MinLength
} from 'class-validator';
import { ObjectId } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';

export class CreateOrderDto {
	@IsNotEmpty()
	@IsString()
	type_pay: string;

	@IsNotEmpty()
	@IsString()
	type: string;

	@IsNotEmpty()
	@IsString()
	product_id: string;

	@IsNotEmpty()
	@IsArray()
	line_item: any[];

	@IsNotEmpty()
	@IsArray ()
	extension: any[];

	@IsNotEmpty()
	@IsString()
	pick_up: string;

	@IsNotEmpty()
	@IsString()
	address: string;

	@IsNotEmpty()
	@IsString()
	name: string;

	@IsNotEmpty()
	@IsString()
	email: string;

	@IsNotEmpty()
	@IsString()
	whatsapp: string;

	@IsOptional()
	@IsString()
	messager: string;
}
