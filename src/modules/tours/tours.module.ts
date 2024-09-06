import { Lang, LangSchema, LangSchemaFactory } from '@modules/langs/entities/lang.entity';
import { Image, ImageSchema } from '@modules/shared/entities/images.schema';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { TourContentModule } from '@modules/tour-content/tour.content.module';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourScheduleModule } from '@modules/tour-schedule/tour-schedule.module';
import { TourServiceModule } from '@modules/tour-service/tour-service.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { TourHighlight, TourHighlightSchema } from '../tour-higlights/entities/tour.highlight.entity';
import { TourType, TourTypeSchema } from '../tour-type/entities/tour.type.entity';
import { Tour, TourSchemaFactory } from '../shared/entities/tour.entity';
import { ToursController } from './tours.controller';
import { ToursService } from './tours.service';
import { Gift, GiftSchema } from '@modules/shared/entities/gift.entity';
import { RabbitMqModule } from '@modules/rabbitmq/rabbitmq.module';
import { TripadvisorModule } from '@modules/tripadvisor/tripadvisor.module';
import { EmailModule } from '@modules/email/email.module';
import { TourContent, TourContentSchema, TourContentSchemaFactory } from '@modules/shared/entities/tour-content.entity';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
                inject: [
                    getModelToken(TourHighlight.name),
                    getModelToken(TourContent.name),
                    getModelToken(TourType.name),
                    getModelToken(Lang.name),
                    getModelToken(Image.name),
                ],
                imports: [
                    MongooseModule.forFeature([
                        { name: TourHighlight.name, schema: TourHighlightSchema },
                        { name: TourContent.name, schema: TourContentSchema },
                        { name: TourType.name, schema: TourTypeSchema },
                        { name: Lang.name, schema: LangSchema },
                        { name: Image.name, schema: ImageSchema },
                    ]),
                ],
            },
            {
                name: Lang.name,
                useFactory: LangSchemaFactory,
            },
            {
                name: TourContent.name,
                useFactory: TourContentSchemaFactory,
            }
        ]),
        TourContentModule,
        TourScheduleModule,
        TourPriceModule,
        TourServiceModule,
        RabbitMqModule,
    ],
    controllers: [ToursController],
    providers: [
        ToursService,
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
    ],
    exports: [ToursService]
})
export class ToursModule { }
