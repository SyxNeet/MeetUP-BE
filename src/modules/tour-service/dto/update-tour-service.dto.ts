import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateTourServiceDto } from './create-tour-service.dto';

export class UpdateTourServiceDto extends PartialType(OmitType(CreateTourServiceDto, [] as const)) { }
