import {
    IsArray,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    Min
} from 'class-validator';

export class SearchDto {
	@IsOptional()
	lat: string;

	@IsOptional()
	long: string;
}
