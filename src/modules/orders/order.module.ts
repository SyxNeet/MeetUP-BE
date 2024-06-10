import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchemaFactory } from './entities/order.entity';
import { OrderService } from './order.service';
import { OrderRepository } from './repositories/order.repository';
import { OrderController } from './order.controller';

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
    ],
    controllers: [OrderController],
    providers: [
        OrderService,
        { provide: 'OrderRepositoryInterface', useClass: OrderRepository },

    ],
    exports: [OrderService]
})
export class OrderModule { }
