import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumberString,
  IsOptional,
  IsString,
} from 'class-validator';

export class ListOrderDto {
  @IsNumberString()
  @IsNotEmpty()
  @ApiProperty({ name: 'limit', required: true, type: Number, example: 10 })
  limit: number;

  @IsNumberString()
  @IsNotEmpty()
  @ApiProperty({ name: 'offset', required: true, type: Number, example: 1 })
  offset: number;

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
}
