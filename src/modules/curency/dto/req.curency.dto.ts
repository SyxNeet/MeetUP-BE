import { Transform } from "class-transformer";
import { IsNotEmpty, IsNumber } from "class-validator";

export class ReqCurencyDto {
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