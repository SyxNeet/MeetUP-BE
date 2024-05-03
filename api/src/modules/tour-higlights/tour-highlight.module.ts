import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourHighlightRepository } from '@modules/shared/repositories/tour-highlight.repository';
import { TourHighlight, TourHighlightSchemaFactory } from './entities/tour.highlight.entity';
import { TourHighlightController } from './tour-highlight.controller';
import { TourHighlightService } from './tour-highlight.service';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourHighlight.name,
                useFactory: TourHighlightSchemaFactory,
                inject: [
                ],
                imports: [
                    MongooseModule.forFeature([
                    ]),
                ],
            },
        ]),
    ],
    controllers: [TourHighlightController],
    providers: [
        TourHighlightService,
        { provide: 'TourHighlightRepositoryInterface', useClass: TourHighlightRepository },

    ],
    exports: [TourHighlightService]
})
export class TourHiglightModule { }
