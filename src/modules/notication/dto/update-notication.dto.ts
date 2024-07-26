import { PartialType } from '@nestjs/swagger';
import { CreateNoticationDto } from './create-notication.dto';

export class UpdateNoticationDto extends PartialType(CreateNoticationDto) {}
