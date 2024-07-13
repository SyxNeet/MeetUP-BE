import {
  IsNotEmpty,
  IsNumberString,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class VendorListDto {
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
}
