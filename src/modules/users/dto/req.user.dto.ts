import { ApiProperty } from "@nestjs/swagger";
import { Transform, Type } from "class-transformer";
import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class ReqUserDto {
    @IsOptional()
    @IsString()
    name: string;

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

export class ReqUserListDto {
    @IsOptional()
    @IsString()
    name: string;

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

    @IsOptional()
    @Type(() => Date)
    @IsDate()
    @ApiProperty({ name: 'endDate', required: false, type: String })
    endDate: Date;

    @IsOptional()
    @Type(() => Date)
    @IsDate()
    @ApiProperty({ name: 'startDate', required: false, type: String })
    startDate: Date;

    @IsOptional()
    @IsString()
    @ApiProperty({ name: 'orderBy', required: false, type: String })
    orderBy: string;

    @IsOptional()
    @IsString()
    @ApiProperty({ name: 'order', required: false, type: String })
    order: string;
}