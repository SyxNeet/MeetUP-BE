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
import { TourPrice } from '../../tour-prices/entities/tour.price.entity';
import { TourSchedule } from '../../tour-schedule/entities/tour.schedule.entity';
import { TourHighlight } from '../../tour-higlights/entities/tour.highlight.entity';
import { User } from '@modules/users/entities/user.entity';
import { TravelType } from '@modules/travel-type/entities/travel.type.entity';
import { Image } from '@modules/shared/entities/images.schema';
import { Lang } from '@modules/shared/entities/lang.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateTourContentDto } from '../../tour-content/dto/create-content.dto';
import { CreateTourScheduleDto } from './create-tour-schedule.dto';
import { CreateTourPriceDto } from './create-tour-price.dto';

export class CreateTourDto {
	@IsNotEmpty()
	@IsArray()
	location_go: string[];

	@IsNotEmpty()
	@IsArray()
	destination: string[];

	@IsNotEmpty()
	@IsNumber()
	numberOfDays: number;

	@IsNotEmpty()
	@IsNumber()
	numberOfNights: number;

	@IsNotEmpty()
	@IsNumber()
	max_client: number;

	@IsNotEmpty()
	@IsNumber()
	min_client: number;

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
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateTourPriceDto)
	price?: CreateTourPriceDto[];

	@IsNotEmpty()
	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateTourScheduleDto)
	schedule?: CreateTourScheduleDto[];

	@IsOptional()
	author?: IdMongodb;

	@IsNotEmpty()
	@IsString()
	name: string

	@IsNotEmpty()
	@IsString()
	description: string

	@IsNotEmpty()
	@IsString()
	content: string

	@IsOptional()
	@IsArray()
	highlight: string[]


}
