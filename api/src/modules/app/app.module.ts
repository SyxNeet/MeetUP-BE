import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { Image, ImageSchema } from '@modules/shared/entities/images.schema';
import { Lang, LangSchema } from '@modules/langs/entities/lang.entity';
import { TourContent, TourContentSchema } from '../tour-content/entities/tour.content.entity';
import { TourHighlight, TourHighlightSchema } from '../tour-higlights/entities/tour.highlight.entity';
import { TourPrice, TourPriceSchema } from '../tour-prices/entities/tour.price.entity';
import { TourSchedule, TourScheduleSchema } from '../tour-schedule/entities/tour.schedule.entity';
import { TourType, TourTypeSchema } from '../tour-type/entities/tour.type.entity';
import { TourContentModule } from '@modules/tour-content/tour.content.module';
import { TourScheduleModule } from '@modules/tour-schedule/tour-schedule.module';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { Tour, TourSchemaFactory } from '@modules/tours/entities/tour.entity';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ToursModule } from '@modules/tours/tours.module';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
                inject: [
                    // getModelToken(TourHighlight.name),
                    // getModelToken(TourContent.name),
                    // getModelToken(TourType.name),
                    // getModelToken(Lang.name),
                    // getModelToken(Image.name),
                ],
                imports: [
                    MongooseModule.forFeature([
                        // { name: TourHighlight.name, schema: TourHighlightSchema },
                        // { name: TourContent.name, schema: TourContentSchema },
                        // { name: TourType.name, schema: TourTypeSchema },
                        // { name: Lang.name, schema: LangSchema },
                        // { name: Image.name, schema: ImageSchema },
                    ]),
                ],
            },
        ]),
        ToursModule,
    ],
    controllers: [AppController],
    providers: [
        AppService,
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
    ],
    exports: [AppService]
})
export class AppClientModule { }
