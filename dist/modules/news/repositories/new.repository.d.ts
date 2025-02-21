import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { NewDocument } from '../../shared/entities/new.entity';
import { NewRepositoryInterface } from '../interfaces/new.interface';
export declare class NewRepository extends BaseRepositoryAbstract<NewDocument> implements NewRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<NewDocument>);
}
