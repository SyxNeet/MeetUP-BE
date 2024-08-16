import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsOptional,
  IsString,
} from 'class-validator';

export class ListOrderDto {
  @IsOptional()
  @IsString()
  name: string;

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
  @ApiProperty({ name: 'search', required: false, type: String })
  search: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ name: 'dateFrom', required: false, type: String })
  dateFrom: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ name: 'dateTo', required: false, type: String })
  dateTo: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ name: 'orderBy', required: false, type: String })
  orderBy: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ name: 'order', required: false, type: String })
  order: string;
}
