import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateTourReviewDto } from './create-tour-review.dto';

export class UpdateTourReviewDto extends PartialType(OmitType(CreateTourReviewDto, [] as const)) { }
