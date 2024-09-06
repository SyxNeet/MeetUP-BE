import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourContentService } from './tour.content.service';
import { TourContentRepository } from '@modules/shared/repositories/tour-content.repository';
import { TourContent, TourContentSchemaFactory } from '@modules/shared/entities/tour-content.entity';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourContent.name,
                useFactory: TourContentSchemaFactory,
                inject: [
                ],
                imports: [
                    MongooseModule.forFeature([

                    ]),
                ],
            },
        ]),
    ],
    controllers: [],
    providers: [
        TourContentService,
        { provide: 'TourContentRepositoryInterface', useClass: TourContentRepository },

    ],
    exports: [TourContentService]
})
export class TourContentModule { }
