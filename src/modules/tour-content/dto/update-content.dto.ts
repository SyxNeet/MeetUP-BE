import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateTourContentDto } from './create-content.dto';

export class UpdateTourContentDto extends PartialType(OmitType(CreateTourContentDto, ["lang"] as const)) { }
