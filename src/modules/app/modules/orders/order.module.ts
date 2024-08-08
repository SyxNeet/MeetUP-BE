import { CurencyModule } from '@modules/curency/curency.module';
import { LangModule } from '@modules/langs/lang.module';
import { HttpModule } from '@nestjs/axios';
import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppOrderController } from './order.controller';
import { AppOrderService } from './order.service';
import { OrderRepository } from './repositories/order.repository';
import { Order, OrderSchemaFactory } from '@modules/shared/entities/order.entity';
import { CommissionService } from '@modules/commission/commission.service';
import { OrderModule } from '@modules/orders/order.module';
import { ToursModule } from '@modules/tours/tours.module';
import { GiftRepository } from '@modules/shared/repositories/gift.repository';
import { Gift, GiftSchemaFactory } from '@modules/shared/entities/gift.entity';
import { CommisisonSchemaFactory, Commission } from '@modules/commission/entities/commission.entity';
import { TourServiceModule } from '@modules/tour-service/tour-service.module';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { AppUserModule } from '../users/user.module';
import { Wallet, WalletSchemaFactory } from '@modules/shared/entities/wallet.entity';
import { AppWalletModule } from '../wallets/wallet.module';
import { AppTransactionModule } from '../transactions/transaction.module';
import { Tour, TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { TourRepository } from '@modules/shared/repositories/tour.repository';
import { User, UserSchemaFactory } from '@modules/shared/entities/user.entity';
import { UsersRepository } from '@modules/shared/repositories/users.repository';
import { RabbitMqModule } from '@modules/rabbitmq/rabbitmq.module';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Order.name,
                useFactory: OrderSchemaFactory,
            },
            {
                name: Tour.name,
                useFactory: TourSchemaFactory,
            },
            {
                name: Gift.name,
                useFactory: GiftSchemaFactory,
            },
            {
                name: Commission.name,
                useFactory: CommisisonSchemaFactory,
            },
            {
                name: Wallet.name,
                useFactory: WalletSchemaFactory,
            },
            {
                name: User.name,
                useFactory: UserSchemaFactory,
            },
        ]),
        HttpModule,
        CurencyModule,
        LangModule,
        ToursModule,
        OrderModule,
        TourServiceModule,
        TourPriceModule,
        AppUserModule,
        RabbitMqModule,
        forwardRef(() => AppWalletModule),
        forwardRef(() => AppTransactionModule),
    ],
    controllers: [AppOrderController],
    providers: [
        AppOrderService,
        CommissionService,
        { provide: 'OrderRepositoryInterface', useClass: OrderRepository },
        { provide: 'TourRepositoryInterface', useClass: TourRepository },
        { provide: 'GiftRepositoryInterface', useClass: GiftRepository },
        { provide: 'UserRepositoryInterface', useClass: UsersRepository },
    ],
    exports: [AppOrderService]
})
export class AppOrderModule { }
