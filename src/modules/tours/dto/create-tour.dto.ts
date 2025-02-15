import { Files } from '@modules/files/entities/files.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TravelType } from '@modules/travel-type/entities/travel.type.entity';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
import { Type } from 'class-transformer';
import {
	ArrayMinSize,
	IsArray,
	IsBoolean,
	IsNotEmpty,
	IsNumber,
	IsObject,
	IsOptional,
	IsString,
	Min,
	ValidateNested
} from 'class-validator';
import { TourType } from '../../tour-type/entities/tour.type.entity';
import { CreateTourPriceDto } from './create-tour-price.dto';
import { CreateTourScheduleDto } from './create-tour-schedule.dto';
import { CreateTourServiceDto } from './create-tour-service.dto';

export class CreateTourDto {
	@IsOptional()
	@IsArray()
	location_go: string[];

	@IsOptional()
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
	google_map_url: Record<string, any>

	@IsOptional()
	@IsString()
	trip_advisor_url: string

	@IsOptional()
	@IsBoolean()
	update_trip_advisor_url: boolean

	@IsOptional()
	@IsBoolean()
	update_google_map_url: boolean

	@IsOptional()
	@IsString()
	widget_url: string

	@IsOptional()
	vendorId: Vendor

	@IsOptional()
	@IsNumber()
	commission_firstdeal: number

	@IsOptional()
	@IsNumber()
	commission: number

	@IsOptional()
	@IsNumber()
	rate: number

	@IsOptional()
	@IsNumber()
	countReview: number

	@IsOptional()
	@IsBoolean()
	is_hot: boolean

	@IsOptional()
	@IsBoolean()
	is_active: boolean
}
