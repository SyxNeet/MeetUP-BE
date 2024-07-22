import { Wallet, WalletDocument } from '@modules/shared/entities/wallet.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WalletRepositoryInterface } from '../interfaces/wallet.interface';

@Injectable()
export class WalletRepository
    extends BaseRepositoryAbstract<WalletDocument>
    implements WalletRepositoryInterface {
    constructor(
        @InjectModel(Wallet.name)
        private readonly main_model: Model<WalletDocument>,
    ) {
        super(main_model);
    }

}
