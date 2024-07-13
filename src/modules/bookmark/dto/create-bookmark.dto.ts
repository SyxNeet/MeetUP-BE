import {
	IsBooleanString,
	IsEnum,
	IsNotEmpty,
	IsOptional,
	IsString,
	MaxLength,
} from 'class-validator';
import { IdMongodb } from '@modules/shared/types/common.type';

export class CreateBookmarkDto {
	@IsNotEmpty()
	@IsString()
	product_id: IdMongodb;
}
