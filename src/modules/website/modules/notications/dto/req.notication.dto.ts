import { Transform } from 'class-transformer';
import {
    IsArray,
    IsEnum,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Length
} from 'class-validator';

export class AppCreateTokenNoticationDto {
    @IsNotEmpty()
    @IsString()
    token: string;
}

export class AppGetNoticationDto {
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

export class AppReadNoticationDto {
    @IsNotEmpty()
    @IsString()
    id: string;
}