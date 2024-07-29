import { CurencyModule } from '@modules/curency/curency.module';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { Tour, TourSchema } from '@modules/shared/entities/tour.entity';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BookmarkController } from './bookmark.controller';
import { BookmarkService } from './bookmark.service';
import { Bookmark, BookmarkSchema } from './entities/bookmark.entity';
import { BookmarkRepository } from './repositories/bookmark.repository';

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: Bookmark.name, schema: BookmarkSchema },
			{ name: Tour.name, schema: TourSchema },
		]),
		CurencyModule,
		TourPriceModule,
		TourWeatherModule,
	],
	controllers: [BookmarkController],
	providers: [
		BookmarkService,
		{
			provide: 'BookmarkRepositoryInterface',
			useClass: BookmarkRepository,
		},
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
	],
	exports: [BookmarkService]
})
export class BookmarkModule { }
