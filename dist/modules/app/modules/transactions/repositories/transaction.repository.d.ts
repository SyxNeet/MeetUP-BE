import { TransactionDocument } from '@modules/shared/entities/transaction.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { TransactionRepositoryInterface } from '../interfaces/transaction.interface';
export declare class TransactionRepository extends BaseRepositoryAbstract<TransactionDocument> implements TransactionRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<TransactionDocument>);
}
