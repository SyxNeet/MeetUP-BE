import { TourCalendarRepository } from '@modules/shared/repositories/tour-calendar.repository';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourCalendar, TourCalendarSchemaFactory } from './entities/tour-calendar.entity';
import { TourCalendarService } from './tour-calendar.service';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourCalendar.name,
                useFactory: TourCalendarSchemaFactory,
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
        TourCalendarService,
        { provide: 'TourCalendarRepositoryInterface', useClass: TourCalendarRepository },

    ],
    exports: [TourCalendarService]
})
export class TourCalendarModule { }
