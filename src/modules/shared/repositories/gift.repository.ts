import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { Gift, GiftDocument } from '../entities/gift.entity';
import { GiftRepositoryInterface } from '../interfaces/gift.interface';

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
