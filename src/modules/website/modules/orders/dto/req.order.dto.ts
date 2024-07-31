import { OmitType, PartialType } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsNotEmpty, IsNumber } from "class-validator";
import { AppCreateOrderDto } from "./app-create-order.dto";

export class ReqOrderDto {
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

export class ReqUpdateOrderDto extends PartialType(OmitType(AppCreateOrderDto, [] as const)) { }