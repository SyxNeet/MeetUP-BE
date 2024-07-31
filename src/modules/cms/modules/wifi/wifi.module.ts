import { CurencyModule } from '@modules/curency/curency.module';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { Tour, TourSchema, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { WifiController } from './wifi.controller';
import { WifiService } from './wifi.service';
import { Wifi, WifiSchema, WifiSchemaFactory } from '../../../shared/entities/wifi.entity';
import { WifiRepository } from './repositories/wifi.repository';
import { ToursModule } from '@modules/tours/tours.module';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: Wifi.name,
				useFactory: WifiSchemaFactory,
			},
		]),
	],
	controllers: [WifiController],
	providers: [
		WifiService,
		{
			provide: 'WifiRepositoryInterface',
			useClass: WifiRepository,
		},
	],
	exports: [WifiService]
})
export class WifiModule { }
