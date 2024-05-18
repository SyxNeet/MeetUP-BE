import {
    IsNotEmpty,
    IsOptional,
    IsString
} from 'class-validator';

export class GetMapPlaceDto {
    @IsNotEmpty()
    @IsString()
    queryText: string;

    @IsOptional()
    @IsString()
    type: string;
}
