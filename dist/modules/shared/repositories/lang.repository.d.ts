import { LangDocument } from '@modules/langs/entities/lang.entity';
import { LangRepositoryInterface } from '@modules/langs/interfaces/lang.interface';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class LangRepository extends BaseRepositoryAbstract<LangDocument> implements LangRepositoryInterface {
    private readonly lang_model;
    constructor(lang_model: Model<LangDocument>);
}
