import { WalletDocument } from '@modules/shared/entities/wallet.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { WalletRepositoryInterface } from '../interfaces/wallet.interface';
export declare class WalletRepository extends BaseRepositoryAbstract<WalletDocument> implements WalletRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<WalletDocument>);
}
