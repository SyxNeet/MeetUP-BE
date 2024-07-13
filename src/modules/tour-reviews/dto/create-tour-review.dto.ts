import {
	IsNotEmpty,
	IsNumber,
	IsString,
	MaxLength
} from 'class-validator';

export class CreateTourReviewDto {
	@IsNotEmpty()
	@IsString()
	@MaxLength(50)
	name: string;

	@IsNotEmpty()
	@IsNumber()
	price: number;
}
