import { CurencyModule } from '@modules/curency/curency.module';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { Tour, TourSchema, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { SettingController } from './setting.controller';
import { SettingService } from './setting.service';
import { Setting, SettingSchema, SettingSchemaFactory } from '../shared/entities/setting.entity';
import { SettingRepository } from './repositories/setting.repository';
import { ToursModule } from '@modules/tours/tours.module';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: Setting.name,
				useFactory: SettingSchemaFactory,
			},
			{
				name: Tour.name,
				useFactory: TourSchemaFactory,
			},
		]),
		CurencyModule,
		TourPriceModule,
		TourWeatherModule,
	],
	controllers: [SettingController],
	providers: [
		SettingService,
		{ provide: 'ToursRepositoryInterface', useClass: TourRepository },
		{
			provide: 'SettingRepositoryInterface',
			useClass: SettingRepository,
		},
	],
	exports: [SettingService]
})
export class SettingModule { }
