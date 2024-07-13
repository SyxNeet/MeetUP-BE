import { MongooseModule } from '@nestjs/mongoose';
import { Commission, CommissionSchema } from './entities/commission.entity';
import { Module } from '@nestjs/common';
import { CommissionService } from './commission.service';
import { Order, OrderSchema } from '@modules/orders/entities/order.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Commission.name,
        schema: CommissionSchema,
      },
      {
        name: Order.name,
        schema: OrderSchema,
      },
    ]),
  ],
  providers: [CommissionService],
})
export class CommissionModule {}
