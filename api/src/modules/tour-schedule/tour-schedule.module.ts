import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourScheduleRepository } from '@modules/shared/repositories/tour-schedule.repository';
import { TourSchedule, TourScheduleSchemaFactory } from './entities/tour.schedule.entity';
import { TourScheduleController } from './tour-schedule.controller';
import { TourScheduleService } from './tour-schedule.service';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourSchedule.name,
                useFactory: TourScheduleSchemaFactory,
                inject: [
                ],
                imports: [
                    MongooseModule.forFeature([
                    ]),
                ],
            },
        ]),
    ],
    controllers: [TourScheduleController],
    providers: [
        TourScheduleService,
        { provide: 'TourScheduleRepositoryInterface', useClass: TourScheduleRepository },
    ],
    exports: [TourScheduleService]
})
export class TourScheduleModule { }
