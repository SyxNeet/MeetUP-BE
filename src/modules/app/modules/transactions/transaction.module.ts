import { CurencyModule } from '@modules/curency/curency.module';
import { Transaction, TransactionSchemaFactory } from '@modules/shared/entities/transaction.entity';
import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TransactionRepository } from './repositories/transaction.repository';
import { AppTransactionService } from './transaction.service';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Transaction.name,
                useFactory: TransactionSchemaFactory,
            },
        ]),
        HttpModule,
        CurencyModule,
    ],
    controllers: [],
    providers: [
        AppTransactionService,
        { provide: 'TransactionRepositoryInterface', useClass: TransactionRepository },
    ],
    exports: [AppTransactionService]
})
export class AppTransactionModule { }
