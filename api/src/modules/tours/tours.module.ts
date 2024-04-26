import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { ToursService } from './tours.service';
import { TourPrice, TourPriceSchema } from './entities/tour.price.schema';
import { TourHighlight, TourHighlightSchema } from './entities/tour.highlight.schema';
import { TourContent, TourContentSchema } from './entities/tour.content.schema';
import { TourSchedule, TourScheduleSchema } from './entities/tour.schedule.schema';
import { TourType, TourTypeSchema } from '../tour-type/entities/tour.type.entity';
import { ToursController } from './tours.controller';
import { Tour, TourSchemaFactory } from './entities/tour.entity';
import { TourRepository } from '@repositories/tour.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
                inject: [
                    getModelToken(TourPrice.name),
                    getModelToken(TourHighlight.name),
                    getModelToken(TourContent.name),
                    getModelToken(TourSchedule.name),
                    getModelToken(TourType.name),
                ],
                imports: [
                    MongooseModule.forFeature([
                        { name: TourPrice.name, schema: TourPriceSchema },
                        { name: TourHighlight.name, schema: TourHighlightSchema },
                        { name: TourContent.name, schema: TourContentSchema },
                        { name: TourSchedule.name, schema: TourScheduleSchema },
                        { name: TourType.name, schema: TourTypeSchema },
                    ]),
                ],
            },
        ]),
    ],
    controllers: [ToursController],
    providers: [
        ToursService,
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },

    ],
    exports: [ToursService]
})
export class ToursModule { }
