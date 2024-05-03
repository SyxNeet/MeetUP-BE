import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateTourHighlightDto } from './create-tour-highlight.dto';

export class UpdateTourHighlightDto extends PartialType(
	OmitType(CreateTourHighlightDto, [] as const),
) {

}
