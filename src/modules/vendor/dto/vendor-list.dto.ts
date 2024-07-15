import {
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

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
}
