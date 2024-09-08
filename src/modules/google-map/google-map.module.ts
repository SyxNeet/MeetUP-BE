import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GoogleMapController } from './google-map.controller';
import { GoogleMapService } from './google-map.service';
import { HttpModule } from '@nestjs/axios';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { Tour, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { ToursModule } from '@modules/tours/tours.module';
import { RabbitMqModule } from '@modules/rabbitmq/rabbitmq.module';

@Module({
    imports: [
        MongooseModule.forFeatureAsync([
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
            },
        ]),
        ConfigModule,
        HttpModule,
        ToursModule,
        RabbitMqModule,
    ],
    controllers: [GoogleMapController],
    providers: [
        GoogleMapService,
        { provide: 'ToursRepositoryInterface', useClass: TourRepository },
    ],
    exports: [GoogleMapService]
})
export class GoogleMapModule { }
