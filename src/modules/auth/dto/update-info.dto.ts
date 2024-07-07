import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import {
    IsBoolean,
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

    @IsOptional()
    @IsString()
    @Matches(/^\+[1-9]\d{1,14}$/)
    whatsapp_contact: string;

    @IsOptional()
    @IsString()
    @Matches(/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/)
    birthday: string;
}

export class UpdateInfoSettingDto {
    @IsOptional()
    @IsString()
    @MaxLength(50)
    provider_code: string;

    @IsOptional()
    @IsString()
    @Matches(/^\+[1-9]\d{1,14}$/)
    phone: string;

    @IsOptional()
    @IsString()
    lang: Lang;

    @IsOptional()
    @IsString()
    curency: Curency;

    @IsOptional()
    @IsString()
    @Matches(/^\+[1-9]\d{1,14}$/)
    whatsapp_contact: string;

    @IsOptional()
    @IsBoolean()
    notication: boolean

    @IsOptional()
    @IsBoolean()
    localtion: boolean

    @IsOptional()
    @IsString()
    @Matches(/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/)
    birthday: string;
}
