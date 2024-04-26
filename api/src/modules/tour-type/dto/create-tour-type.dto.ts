import { User } from '@modules/users/entities/user.entity';
import {
	IsNotEmpty,
	IsOptional,
	MaxLength,
	MinLength
} from 'class-validator';

export class CreateTourTypeDto {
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
	author?: User;
}
