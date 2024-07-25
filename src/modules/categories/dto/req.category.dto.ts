import { Transform } from "class-transformer";
import { IsNotEmpty, IsNumber } from "class-validator";

export class CMSGetCategoryDto {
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