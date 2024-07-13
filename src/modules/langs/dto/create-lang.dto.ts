import {
	IsNotEmpty,
	IsOptional,
	MaxLength,
	MinLength
} from 'class-validator';

export class CreateLangDto {
	@IsNotEmpty()
	@MaxLength(50)
	name: string;

	@IsOptional()
	@MinLength(50)
	slug?: string;
}
