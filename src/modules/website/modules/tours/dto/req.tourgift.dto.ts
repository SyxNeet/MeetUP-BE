import { IsOptional } from "class-validator";

export class GetTourGiftDto {
    @IsOptional()
    limit: string;

    @IsOptional()
    page: string;
}