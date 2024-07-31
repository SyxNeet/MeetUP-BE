import { Files } from '@modules/files/entities/files.entity';
import {
	IsArray,
	IsNotEmpty,
	IsNumber,
	IsObject,
	IsOptional,
	IsString
} from 'class-validator';

export class CreateWifiDto {
	@IsNotEmpty()
	@IsString()
	name: string

	@IsNotEmpty()
	@IsObject()
	vendorId: Record<string, string>;
}
