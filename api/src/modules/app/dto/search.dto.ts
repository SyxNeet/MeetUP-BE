import {
    IsArray,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    Min
} from 'class-validator';

export class SearchDto {
	@IsOptional()
	@IsNumber()
	lat: number;

	@IsOptional()
	@IsNumber()
	long: number;
}
