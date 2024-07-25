import { CurencyModule } from '@modules/curency/curency.module';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Category, CategorySchemaFactory } from '../shared/entities/categories.entity';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { CategoryRepository } from './repositories/category.repository';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: Category.name,
				useFactory: CategorySchemaFactory,
			},
		]),
		CurencyModule,
		TourPriceModule,
		TourWeatherModule,
	],
	controllers: [CategoryController],
	providers: [
		CategoryService,
		{
			provide: 'CategoryRepositoryInterface',
			useClass: CategoryRepository,
		},
	],
	exports: [CategoryService]
})
export class CategoryModule { }
