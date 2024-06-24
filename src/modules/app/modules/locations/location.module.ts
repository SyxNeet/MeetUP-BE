import { Location, LocationSchemaFactory } from '@modules/shared/entities/location.entity';
import { LocationRepository } from '@modules/locations/repositories/location.repository';
import { Tour, TourSchemaFactory } from '@modules/tours/entities/tour.entity';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppLocationService } from './location.service';
import { AppLocationController } from './location.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Location.name,
                useFactory: LocationSchemaFactory,
            },
        ]),
        HttpModule,
    ],
    controllers: [AppLocationController],
    providers: [
        AppLocationService,
        { provide: 'LocationRepositoryInterface', useClass: LocationRepository },
    ],
    exports: [AppLocationService]
})
export class AppLocationModule { }
