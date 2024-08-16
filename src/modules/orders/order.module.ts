import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { OrderService } from './order.service';
import { OrderRepository } from './repositories/order.repository';
import { OrderController } from './order.controller';
import { CurencyModule } from '@modules/curency/curency.module';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourServiceModule } from '@modules/tour-service/tour-service.module';
import { ToursModule } from '@modules/tours/tours.module';
import {
  Gift,
  GiftSchema,
  GiftSchemaFactory,
} from '@modules/shared/entities/gift.entity';
import { GiftModule } from '@modules/cms/modules/gift/gift.module';
import { GiftRepository } from '@modules/shared/repositories/gift.repository';
import { Order, OrderSchema } from '@modules/shared/entities/order.entity';
import { EmailModule } from '@modules/email/email.module';
import { Transaction, TransactionSchema } from '@modules/shared/entities/transaction.entity';

@Module({
  imports: [
    ConfigModule,
    MongooseModule.forFeature([
      {
        name: Order.name,
        schema: OrderSchema,
        // inject: [
        // ],
        // imports: [
        //     MongooseModule.forFeature([
        //     ]),
        // ],
      },
      {
        name: Gift.name,
        schema: GiftSchema,
      },
      {
        name: Transaction.name,
        schema: TransactionSchema,
      }
    ]),
    CurencyModule,
    ToursModule,
    TourPriceModule,
    TourServiceModule,
    GiftModule,
    EmailModule,
  ],
  controllers: [OrderController],
  providers: [
    OrderService,
    { provide: 'OrderRepositoryInterface', useClass: OrderRepository },
    { provide: 'GiftRepositoryInterface', useClass: GiftRepository },
  ],
  exports: [OrderService],
})
export class OrderModule { }
