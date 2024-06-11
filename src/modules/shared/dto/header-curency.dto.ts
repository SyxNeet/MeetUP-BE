import { ECurency } from "@modules/curency/entities/curency.entity";
import { Expose } from "class-transformer";
import { IsDefined, IsEnum, IsString } from "class-validator";

export class CustomeHeaderDTO {
    @IsString()
    @IsDefined()
    @IsEnum(ECurency)
    @Expose({ name: 'x-curency' })        // required as headers are case insensitive
    curency: string;
}
