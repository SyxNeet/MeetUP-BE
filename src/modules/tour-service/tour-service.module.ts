import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourService, TourServiceSchemaFactory } from './entities/tour.service.entity';
import { TourServiceService } from './tour-service.service';
import { TourServiceRepository } from './repositories/tour-service.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourService.name,
                useFactory: TourServiceSchemaFactory,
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
        TourServiceService,
        { provide: 'TourServiceRepositoryInterface', useClass: TourServiceRepository },

    ],
    exports: [TourServiceService]
})
export class TourServiceModule { }
