import {
	IsNotEmpty,
	IsNumber,
	IsString,
	MaxLength
} from 'class-validator';

export class CreateTourPriceDto {
	@IsNotEmpty()
	@IsString()
	@MaxLength(50)
	name: string;

	@IsNotEmpty()
	@IsNumber()
	price: number;
}
