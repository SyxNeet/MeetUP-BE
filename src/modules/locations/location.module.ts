import { CurencyModule } from '@modules/curency/curency.module';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { Tour, TourSchema, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { LocationController } from './location.controller';
import { LocationService } from './location.service';
import { Location, LocationSchema, LocationSchemaFactory } from '../shared/entities/location.entity';
import { LocationRepository } from './repositories/location.repository';
import { ToursModule } from '@modules/tours/tours.module';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: Location.name,
				useFactory: LocationSchemaFactory,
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
	controllers: [LocationController],
	providers: [
		LocationService,
		{ provide: 'ToursRepositoryInterface', useClass: TourRepository },
		{
			provide: 'LocationRepositoryInterface',
			useClass: LocationRepository,
		},
	],
	exports: [LocationService]
})
export class LocationModule { }
