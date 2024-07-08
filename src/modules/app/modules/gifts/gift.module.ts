import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Special, SpecialSchemaFactory } from '@modules/shared/entities/special.entity';
import { SpecialRepository } from '@modules/specials/repositories/special.repository';
import { CurencyModule } from '@modules/curency/curency.module';
import { AppGiftService } from './gift.service';
import { Gift, GiftSchemaFactory } from '@modules/shared/entities/gift.entity';
import { GiftRepository } from '@modules/shared/repositories/gift.repository';
import { AppGiftController } from './gift.controller';
import { ToursModule } from '@modules/tours/tours.module';
import { AppTourModule } from '../tours/tour.module';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Gift.name,
                useFactory: GiftSchemaFactory,
            },
        ]),
        CurencyModule,
        AppTourModule,
    ],
    controllers: [
        AppGiftController
    ],
    providers: [
        AppGiftService,
        { provide: 'GiftRepositoryInterface', useClass: GiftRepository },
    ],
    exports: [
        AppGiftService
    ]
})
export class AppGiftModule { }
