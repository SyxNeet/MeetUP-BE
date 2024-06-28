import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { GiftDocument } from '../entities/gift.entity';
import { GiftRepositoryInterface } from '../interfaces/gift.interface';
export declare class GiftRepository extends BaseRepositoryAbstract<GiftDocument> implements GiftRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<GiftDocument>);
}
