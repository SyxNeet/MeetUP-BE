import { Transform } from 'class-transformer';
import {
    IsArray,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Length
} from 'class-validator';

export class AppCreateOrderDto {
    @IsNotEmpty()
    @IsString()
    @Length(10)
    date: string;

    @IsNotEmpty()
    @IsString()
    type_pay: string;

    @IsNotEmpty()
    @IsString()
    type: string;

    @IsNotEmpty()
    @IsString()
    product_id: string;

    @IsNotEmpty()
    @IsArray()
    line_item: any[];

    @IsNotEmpty()
    @IsArray()
    extension: any[];

    @IsOptional()
    @IsArray()
    extensionPrivate: any[];

    @IsNotEmpty()
    @IsString()
    pick_up: string;

    @IsOptional()
    @IsString()
    address: string;

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    email: string;

    @IsOptional()
    @IsString()
    whatsapp: string;

    @IsOptional()
    @IsString()
    messager: string;

    @IsOptional()
    @IsString()
    status: string;

    @IsOptional()
    @IsNumber()
    @Transform(({ value }) => {
        return Number(value);
    })
    discount: number;
}

export class AppCreateOrderWebDto {
    @IsNotEmpty()
    @IsString()
    @Length(10)
    date: string;

    @IsNotEmpty()
    @IsString()
    type_pay: string;

    @IsNotEmpty()
    @IsString()
    type: string;

    @IsNotEmpty()
    @IsString()
    product_id: string;

    @IsNotEmpty()
    @IsArray()
    line_item: any[];

    @IsNotEmpty()
    @IsArray()
    extension: any[];

    @IsNotEmpty()
    @IsString()
    pick_up: string;

    @IsOptional()
    @IsString()
    address: string;

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    email: string;

    @IsOptional()
    @IsString()
    whatsapp: string;

    @IsOptional()
    @IsString()
    messager: string;

    @IsNotEmpty()
    @IsString()
    callback: string;
}