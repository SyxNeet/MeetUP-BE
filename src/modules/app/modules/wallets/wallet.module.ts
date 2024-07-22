import { CommisisonSchemaFactory, Commission } from '@modules/commission/entities/commission.entity';
import { CurencyModule } from '@modules/curency/curency.module';
import { LangModule } from '@modules/langs/lang.module';
import { OrderModule } from '@modules/orders/order.module';
import { Gift, GiftSchemaFactory } from '@modules/shared/entities/gift.entity';
import { Order, OrderSchemaFactory } from '@modules/shared/entities/order.entity';
import { Wallet, WalletSchemaFactory } from '@modules/shared/entities/wallet.entity';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourServiceModule } from '@modules/tour-service/tour-service.module';
import { ToursModule } from '@modules/tours/tours.module';
import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppUserModule } from '../users/user.module';
import { WalletRepository } from './repositories/wallet.repository';
import { AppWalletService } from './wallet.service';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Wallet.name,
                useFactory: WalletSchemaFactory,
            },
        ]),
        HttpModule,
        CurencyModule,
    ],
    controllers: [],
    providers: [
        AppWalletService,
        { provide: 'WalletRepositoryInterface', useClass: WalletRepository },
    ],
    exports: [AppWalletService]
})
export class AppWalletModule { }
