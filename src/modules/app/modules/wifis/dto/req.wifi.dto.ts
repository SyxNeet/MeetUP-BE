import { IsNotEmpty } from "class-validator";

export class ReqWifiDto {
    @IsNotEmpty()
    name: string;
}