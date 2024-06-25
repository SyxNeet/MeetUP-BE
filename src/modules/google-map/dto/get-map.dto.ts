import {
    IsNotEmpty,
    IsOptional,
    IsString,
    MinLength
} from 'class-validator';

export class GetMapPlaceDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(1)
    queryText: string;

    @IsOptional()
    @IsString()
    type: string;
}
