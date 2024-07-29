import { CurencyModule } from '@modules/curency/curency.module';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { Tour, TourSchema } from '@modules/shared/entities/tour.entity';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SpecialController } from './special.controller';
import { SpecialService } from './special.service';
import { Special, SpecialSchema } from '../shared/entities/special.entity';
import { SpecialRepository } from './repositories/special.repository';

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: Special.name, schema: SpecialSchema },
			{ name: Tour.name, schema: TourSchema },
		]),
		CurencyModule,
		TourPriceModule,
		TourWeatherModule,
	],
	controllers: [SpecialController],
	providers: [
		SpecialService,
		{
			provide: 'SpecialRepositoryInterface',
			useClass: SpecialRepository,
		},
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
	],
	exports: [SpecialService]
})
export class SpecialModule { }
