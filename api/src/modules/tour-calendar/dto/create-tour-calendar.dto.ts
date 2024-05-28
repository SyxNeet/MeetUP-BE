import {
	IsNotEmpty,
	IsString,
	MaxLength,
	MinLength
} from 'class-validator';

export class CreateTourCalendarDto {
	@IsNotEmpty()
	@IsString()
	@MaxLength(8)
	@MinLength(8)
	day: string;
}
