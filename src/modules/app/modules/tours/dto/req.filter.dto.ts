import { Transform } from 'class-transformer';
import {
    IsArray,
    IsEnum,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Min,
    ValidateIf
} from 'class-validator';

export enum APP_TOUR_FILTER_SETTING {
    TRAVEL_MODE = "travel_type",
    KEY_MODE = "search"
}

export enum ESumbol {
    "All" = "all",
    Equal = "=",
    Low = "<",
    High = ">",
}

export enum ESort {
    "All" = "all",
    "Price_ASC" = "price_asc",
    "Price_DESC" = "price_desc",
    "Rate_ASC" = "rate_asc",
    "Rate_DESC" = "rate_desc",
}

export class SearchFilterDto {

    @ValidateIf(o => !o?.travel_type)
    @IsNotEmpty()
    @IsString()
    keyword: string;

    @ValidateIf(o => !o?.keyword)
    @IsNotEmpty()
    @IsString()
    travel_type: string;

    @ValidateIf(o => o?.duration_symbol != ESumbol.All)
    @IsNotEmpty()
    @IsNumber()
    @Transform(({ value }) => {
        return Number(value);
    })
    duration: number;

    @IsNotEmpty()
    @IsEnum(ESumbol)
    duration_symbol: ESumbol;

    @IsNotEmpty()
    @IsEnum(ESort)
    sort: ESort;

    @IsNotEmpty()
    @IsNumber()
    @Transform(({ value }) => {
        return Number(value);
    })
    limit: number;

    @IsNotEmpty()
    @IsNumber()
    @Transform(({ value }) => {
        return Number(value);
    })
    page: number;
}