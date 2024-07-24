import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { GiftRepositoryInterface } from '../interfaces/gift.interface';
import { Gift, GiftDocument } from '@modules/shared/entities/gift.entity';

@Injectable()
export class GiftRepository
    extends BaseRepositoryAbstract<GiftDocument>
    implements GiftRepositoryInterface {
    constructor(
        @InjectModel(Gift.name)
        private readonly main_model: Model<GiftDocument>,
    ) {
        super(main_model);
    }

}
