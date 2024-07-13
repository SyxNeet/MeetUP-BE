import {
	IsNotEmpty,
	IsNumber,
	IsString,
	MaxLength
} from 'class-validator';

export class CreateTourServiceDto {
	@IsNotEmpty()
	@IsString()
	@MaxLength(50)
	name: string;

	@IsNotEmpty()
	@IsNumber()
	price: number;

	@IsNotEmpty()
	@IsString()
	@MaxLength(50)
	unit: string;
}
