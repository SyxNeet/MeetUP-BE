import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { GiftRepositoryInterface } from '../interfaces/gift.interface';
import { GiftDocument } from '@modules/shared/entities/gift.entity';
export declare class GiftRepository extends BaseRepositoryAbstract<GiftDocument> implements GiftRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<GiftDocument>);
}
