import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateTourPriceDto } from './create-tour-price.dto';

export class UpdateTourPriceDto extends PartialType(OmitType(CreateTourPriceDto, [] as const)) { }
