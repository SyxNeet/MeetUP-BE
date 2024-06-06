import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import {
    IsEmail,
    IsNotEmpty,
    IsOptional,
    IsString,
    Matches,
    MaxLength
} from 'class-validator';
export class UpdateInfoDto {
    @IsOptional()
    @IsString()
    @MaxLength(50)
    provider_code: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(50)
    name: string;

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    @Matches(/^\+[1-9]\d{1,14}$/)
    phone: string;

    @IsNotEmpty()
    @IsString()
    lang: Lang;

    @IsNotEmpty()
    @IsString()
    curency: Curency;
}
