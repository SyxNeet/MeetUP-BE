import { BaseRepositoryInterface } from "@modules/shared/base/base.interface.repository";
import { Transaction } from "@modules/shared/entities/transaction.entity";

export type TransactionRepositoryInterface = BaseRepositoryInterface<Transaction>;
