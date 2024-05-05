import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateVendorDto } from './create-tour-type.dto';

export class UpdateVendorDto extends PartialType(
	OmitType(CreateVendorDto, [] as const),
) {

}
