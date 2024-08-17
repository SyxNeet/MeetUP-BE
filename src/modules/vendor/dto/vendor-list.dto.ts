import {
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';

export class VendorListDto {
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
  @ApiProperty({ name: 'page', required: true, type: Number, example: 10 })
  page: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ name: 'search', required: false, type: String })
  search: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  @ApiProperty({ name: 'startDate', required: false, type: String })
  readonly startDate?: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  @ApiProperty({ name: 'endDate', required: false, type: String })
  readonly endDate?: Date;
}
