import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchemaFactory } from './entities/order.entity';
import { OrderService } from './order.service';
import { OrderRepository } from './repositories/order.repository';
import { OrderController } from './order.controller';
import { CurencyModule } from '@modules/curency/curency.module';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourServiceModule } from '@modules/tour-service/tour-service.module';
import { ToursModule } from '@modules/tours/tours.module';
import { Gift, GiftSchemaFactory } from '@modules/shared/entities/gift.entity';
import { GiftModule } from '@modules/cms/modules/gift/gift.module';
import { GiftRepository } from '@modules/shared/repositories/gift.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Order.name,
                useFactory: OrderSchemaFactory,
                // inject: [
                // ],
                // imports: [
                //     MongooseModule.forFeature([
                //     ]),
                // ],
            },
            {
                name: Gift.name,
                useFactory: GiftSchemaFactory,
            },
        ]),
        CurencyModule,
        ToursModule,
        TourPriceModule,
        TourServiceModule,
        GiftModule,
    ],
    controllers: [OrderController],
    providers: [
        OrderService,
        { provide: 'OrderRepositoryInterface', useClass: OrderRepository },
        { provide: 'GiftRepositoryInterface', useClass: GiftRepository },
    ],
    exports: [OrderService]
})
export class OrderModule { }
