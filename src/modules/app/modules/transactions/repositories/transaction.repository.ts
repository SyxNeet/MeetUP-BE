import { Transaction, TransactionDocument } from '@modules/shared/entities/Transaction.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TransactionRepositoryInterface } from '../interfaces/transaction.interface';

@Injectable()
export class TransactionRepository
    extends BaseRepositoryAbstract<TransactionDocument>
    implements TransactionRepositoryInterface {
    constructor(
        @InjectModel(Transaction.name)
        private readonly main_model: Model<TransactionDocument>,
    ) {
        super(main_model);
    }

}
