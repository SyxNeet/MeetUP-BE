import { ApiProperty } from "@nestjs/swagger";
import { Transform, Type } from "class-transformer";
import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class ReqTourFilterDto {
    @IsNotEmpty()
    @IsNumber()
    @Transform(({ value }) => {
        return Number(value);
    })
    @ApiProperty({ name: 'limit', required: true, type: Number, example: 10 })
    limit: number;

    @IsNotEmpty()
    @IsNumber()
    @Transform(({ value }) => {
        return Number(value);
    })
    @ApiProperty({ name: 'offset', required: true, type: Number, example: 1 })
    page: number;


    @IsOptional()
    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    vendorId: string;

    @IsNotEmpty()
    @Type(() => Date)
    @IsDate()
    readonly startDate: Date;

    @IsNotEmpty()
    @Type(() => Date)
    @IsDate()
    readonly endDate: Date;

    @IsOptional()
    @IsString()
    status: string;
}
