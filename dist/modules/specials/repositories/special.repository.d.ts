import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { SpecialDocument } from '../../shared/entities/special.entity';
import { SpecialRepositoryInterface } from '../interfaces/special.interface';
export declare class SpecialRepository extends BaseRepositoryAbstract<SpecialDocument> implements SpecialRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<SpecialDocument>);
}
