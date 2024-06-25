import { CurencyDocument } from '@modules/curency/entities/curency.entity';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { CurencyRepositoryInterface } from '@modules/curency/interfaces/curency.interface';
export declare class CurencyRepository extends BaseRepositoryAbstract<CurencyDocument> implements CurencyRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<CurencyDocument>);
}
