import { Type } from 'class-transformer';
import {
	ArrayMinSize,
	IsArray,
	IsBoolean,
	IsEmail,
	IsEnum,
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsPhoneNumber,
	IsString,
	IsStrongPassword,
	MaxLength,
	ValidateNested,
} from 'class-validator';
import { TourType } from '../../tour-type/entities/tour.type.entity';
import { TourPrice } from '../entities/tour.price.schema';
import { TourSchedule } from '../entities/tour.schedule.schema';
import { TourHighlight } from '../entities/tour.highlight.schema';
import { User } from '@modules/users/entities/user.entity';
import { TravelType } from 'src/schemas/travel.type.schema';
import { Image } from 'src/schemas/images.schema';
import { Lang } from 'src/schemas/lang.schame';

export class CreateTourDto {
	@IsNotEmpty()
	@MaxLength(50)
	location_go: string;

	@IsNotEmpty()
	@MaxLength(50)
	destination: string;

	@IsNotEmpty()
	@IsNumber()
	max_client: string;

	@IsNotEmpty()
	@IsNumber()
	min_client: string;

	@IsNotEmpty()
	@IsArray()
	lang: Lang[];

	@IsNotEmpty()
	@IsBoolean()
	accept_cancel: Boolean;

	@IsOptional()
	@IsNumber()
	cancel_before_day?: Number;

	@IsOptional()
	@IsString()
	video?: String;

	@IsOptional()
	@IsArray()
	images?: Image[];

	@IsNotEmpty()
	type: TourType;

	@IsNotEmpty()
	travel_type: TravelType;

	@IsOptional()
	@IsArray()
	utilitiesIncluded?: String[];

	@IsOptional()
	@IsArray()
	exclusionUtility?: String[];

	@IsOptional()
	@IsArray()
	price?: TourPrice[];

	@IsOptional()
	@IsArray()
	schedule?: TourSchedule[];

	@IsOptional()
	@IsArray()
	highlight?: TourHighlight[];

	@IsOptional()
	author?: User;
}
