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

    @IsNotEmpty()
    limit: string;

    @IsNotEmpty()
    page: string;

    @IsNotEmpty()
    type: string;
}


export class ReviewOverviewDto {
    @IsOptional()
    limit: string;

    @IsOptional()
    page: string;
}

export class RelatedDto {
    @IsNotEmpty()
    limit: string;
}