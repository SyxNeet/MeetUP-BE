import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { TripadvisorController } from './tripadvisor.controller';
import { TripadvisorService } from './tripadvisor.service';
import { ToursModule } from '@modules/tours/tours.module';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { Tour, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
    imports: [
        MongooseModule.forFeatureAsync([
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
            },
        ]),
        HttpModule,
        ToursModule,
    ],
    controllers: [TripadvisorController],
    providers: [
        TripadvisorService,
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
    ],
    exports: [
        TripadvisorService
    ]
})
export class TripadvisorModule { }
