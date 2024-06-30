import { IdMongodb } from '@modules/shared/types/common.type';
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

export class SearchGiftFilterDto {

    @IsOptional()
    @IsString()
    locationId: IdMongodb;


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