import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsDate,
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
