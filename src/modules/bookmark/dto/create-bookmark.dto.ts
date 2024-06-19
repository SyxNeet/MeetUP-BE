import {
	IsBooleanString,
	IsEnum,
	IsNotEmpty,
	IsOptional,
	IsString,
	MaxLength,
} from 'class-validator';
import { User } from '@modules/users/entities/user.entity';
import { IdMongodb } from '@modules/shared/types/common.type';

export class CreateBookmarkDto {
	@IsNotEmpty()
	@IsString()
	product_id: IdMongodb;
}
