import { Location, LocationSchemaFactory } from '@modules/shared/entities/location.entity';
import { LocationRepository } from '@modules/locations/repositories/location.repository';
import { Tour, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppLocationService } from './location.service';
import { AppLocationController } from './location.controller';
import { HttpModule } from '@nestjs/axios';
import { Gift, GiftSchemaFactory } from '@modules/shared/entities/gift.entity';
import { GiftRepository } from '@modules/shared/repositories/gift.repository';
import { CurencyModule } from '@modules/curency/curency.module';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Location.name,
                useFactory: LocationSchemaFactory,
            },
            {
                name: Gift.name,
                useFactory: GiftSchemaFactory,
            },
        ]),
        HttpModule,
        CurencyModule,
    ],
    controllers: [AppLocationController],
    providers: [
        AppLocationService,
        { provide: 'LocationRepositoryInterface', useClass: LocationRepository },
        { provide: 'GiftRepositoryInterface', useClass: GiftRepository },
    ],
    exports: [AppLocationService]
})
export class AppLocationModule { }
