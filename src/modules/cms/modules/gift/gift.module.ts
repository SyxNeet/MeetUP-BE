import { CurencyModule } from '@modules/curency/curency.module';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { Tour, TourSchema, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { GiftController } from './gift.controller';
import { GiftService } from './gift.service';
import { Gift, GiftSchema, GiftSchemaFactory } from '../../../shared/entities/gift.entity';
import { GiftRepository } from './repositories/gift.repository';
import { ToursModule } from '@modules/tours/tours.module';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: Gift.name,
				useFactory: GiftSchemaFactory,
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
	controllers: [GiftController],
	providers: [
		GiftService,
		{ provide: 'ToursRepositoryInterface', useClass: TourRepository },
		{
			provide: 'GiftRepositoryInterface',
			useClass: GiftRepository,
		},
	],
	exports: [GiftService]
})
export class GiftModule { }
