import { User } from '@modules/users/entities/user.entity';
import {
	IsNotEmpty,
	IsOptional,
	IsString,
	MaxLength,
	MinLength
} from 'class-validator';
import { IdMongodb } from '@modules/shared/types/common.type';

export class VendorListDto {
	@IsOptional()
	@IsString()
	name: string;

	@IsOptional()
	@IsString()
	limit: string;

	@IsOptional()
	@IsString()
	page: string;
}
