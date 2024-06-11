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

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Order.name,
                useFactory: OrderSchemaFactory,
                inject: [
                ],
                imports: [
                    MongooseModule.forFeature([
                    ]),
                ],
            },
        ]),
        CurencyModule,
        ToursModule,
        TourPriceModule,
        TourServiceModule,
    ],
    controllers: [OrderController],
    providers: [
        OrderService,
        { provide: 'OrderRepositoryInterface', useClass: OrderRepository },

    ],
    exports: [OrderService]
})
export class OrderModule { }
