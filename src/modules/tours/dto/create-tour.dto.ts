import { Type } from 'class-transformer';
import {
	ArrayMinSize,
	IsArray,
	IsBoolean,
	IsEmail,
	IsEnum,
	IsNotEmpty,
	IsNumber,
	IsObject,
	IsOptional,
	IsPhoneNumber,
	IsString,
	IsStrongPassword,
	MaxLength,
	Min,
	ValidateNested,
} from 'class-validator';
import { TourType } from '../../tour-type/entities/tour.type.entity';
import { TourPrice } from '../../tour-prices/entities/tour.price.entity';
import { TourSchedule } from '../../tour-schedule/entities/tour.schedule.entity';
import { TourHighlight } from '../../tour-higlights/entities/tour.highlight.entity';
import { User } from '@modules/users/entities/user.entity';
import { TravelType } from '@modules/travel-type/entities/travel.type.entity';
import { Image } from '@modules/shared/entities/images.schema';
import { Lang } from '@modules/langs/entities/lang.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateTourContentDto } from '../../tour-content/dto/create-content.dto';
import { CreateTourScheduleDto } from './create-tour-schedule.dto';
import { CreateTourPriceDto } from './create-tour-price.dto';
import { Files } from '@modules/files/entities/files.entity';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
import { CreateTourServiceDto } from './create-tour-service.dto';

export class CreateTourDto {
	@IsNotEmpty()
	@IsArray()
	location_go: string[];

	@IsNotEmpty()
	@IsObject()
	destination: object;

	@IsNotEmpty()
	@IsNumber()
	@Min(0)
	numberOfDays: number;

	@IsNotEmpty()
	@IsNumber()
	@Min(0)
	numberOfNights: number;

	@IsNotEmpty()
	@IsNumber()
	max_client: number;

	@IsNotEmpty()
	@IsNumber()
	min_client: number;

	@IsNotEmpty()
	@IsArray()
	langs: Lang[];

	@IsNotEmpty()
	@IsBoolean()
	accept_cancel: Boolean;

	@IsOptional()
	@IsNumber()
	@Min(0)
	cancel_before_day?: Number;

	@IsOptional()
	@IsString()
	video?: String;

	@IsOptional()
	@IsArray()
	images?: Files[];

	@IsOptional()
	@IsArray()
	shortVideo?: Files[];

	@IsOptional()
	type: TourType;

	@IsNotEmpty()
	@IsArray()
	@ArrayMinSize(1)
	travel_type: TravelType[];

	@IsOptional()
	@IsArray()
	utilitiesIncluded?: String[];

	@IsOptional()
	@IsArray()
	exclusionUtility: String[];

	@IsOptional()
	@IsArray()
	utilitiesIncluded_input: String[];

	@IsOptional()
	@IsArray()
	exclusionUtility_input: String[];

	@IsOptional()
	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateTourPriceDto)
	prices?: CreateTourPriceDto[];

	@IsNotEmpty()
	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateTourScheduleDto)
	schedules?: CreateTourScheduleDto[];

	@IsOptional()
	author?: IdMongodb;

	@IsNotEmpty()
	@IsString()
	name: string

	@IsNotEmpty()
	@IsString()
	description: string

	@IsOptional()
	@IsString()
	content: string

	@IsOptional()
	@IsArray()
	highlight: string[]

	@IsOptional()
	@IsArray()
	QandA: object[]

	@IsOptional()
	@IsObject()
	infoOther: object

	@IsOptional()
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => CreateTourServiceDto)
	extra_service?: CreateTourServiceDto[];

	@IsNotEmpty()
	@IsArray()
	startDayRelay: string[]

	@IsOptional()
	@IsString()
	video_url: string

	@IsOptional()
	@IsObject()
	google_map_url: Record<string, any>

	@IsOptional()
	@IsString()
	trip_advisor_url: string

	@IsOptional()
	vendorId: Vendor

	@IsOptional()
	@IsNumber()
	commission_firstdeal: number

	@IsOptional()
	@IsNumber()
	commission: number
}
