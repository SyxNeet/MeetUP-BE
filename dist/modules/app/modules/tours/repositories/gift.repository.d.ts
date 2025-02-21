import { GiftDocument } from '@modules/shared/entities/gift.entity';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
export declare class GiftRepository extends BaseRepositoryAbstract<GiftDocument> implements GiftRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<GiftDocument>);
}
