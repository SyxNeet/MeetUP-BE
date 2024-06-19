import {
    IsArray,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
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

    @IsOptional()
    customer_id: string;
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

export class BookmarkPaginateDto {
    @IsNotEmpty()
    @IsString()
    limit: string;

    @IsNotEmpty()
    page: string;

    @IsOptional()
    @IsString()
    sort: string;

    @IsOptional()
    @IsString()
    sortBy: string;
}