import {
    IsArray,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Min,
    ValidateIf
} from 'class-validator';

export class SearchAutoCompalteDto {
    @ValidateIf(o => o.type === 'travel-tour-location')
    @IsNotEmpty()
    @IsString()
    lat: string;

    @ValidateIf(o => o.type === 'travel-tour-location')
    @IsNotEmpty()
    @IsString()
    long: string;

    @IsNotEmpty()
    limit: string;

    @IsNotEmpty()
    page: string;

    @IsNotEmpty()
    type: string;

    @IsOptional()
    customer_id: string;
}