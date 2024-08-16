import { Files } from '@modules/files/entities/files.entity';
import {
	IsArray,
	IsNotEmpty,
	IsObject,
	IsOptional
} from 'class-validator';

export class CreateSettingDto {
	@IsOptional()
	@IsObject()
	key?: Files;

	@IsNotEmpty()
	@IsArray()
	data: Record<string, any>[]
}
