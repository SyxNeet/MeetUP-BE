import { PartialType } from '@nestjs/swagger';
import { CreateNoticationTemplateDto } from './create-notication-template.dto';

export class UpdateNoticationTemplateDto extends PartialType(CreateNoticationTemplateDto) {}
