import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateTourCalendarDto } from './create-tour-calendar.dto';

export class UpdateTourCalendarDto extends PartialType(OmitType(CreateTourCalendarDto, [] as const)) { }
