import { CurencyModule } from '@modules/curency/curency.module';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { Tour, TourSchema, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { NewController } from './new.controller';
import { NewService } from './new.service';
import { New, NewSchema, NewSchemaFactory } from '../shared/entities/new.entity';
import { NewRepository } from './repositories/new.repository';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: New.name,
				useFactory: NewSchemaFactory,
			},
		]),
		CurencyModule,
		TourPriceModule,
		TourWeatherModule,
	],
	controllers: [NewController],
	providers: [
		NewService,
		{
			provide: 'NewRepositoryInterface',
			useClass: NewRepository,
		},
	],
	exports: [NewService]
})
export class NewModule { }
