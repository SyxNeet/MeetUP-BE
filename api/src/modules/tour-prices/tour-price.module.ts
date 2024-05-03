import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourPriceRepository } from '@modules/shared/repositories/tour-price.repository';
import { TourPrice, TourPriceSchemaFactory } from './entities/tour.price.entity';
import { TourPriceService } from './tour-price.service';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourPrice.name,
                useFactory: TourPriceSchemaFactory,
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
        TourPriceService,
        { provide: 'TourPriceRepositoryInterface', useClass: TourPriceRepository },

    ],
    exports: [TourPriceService]
})
export class TourPriceModule { }
