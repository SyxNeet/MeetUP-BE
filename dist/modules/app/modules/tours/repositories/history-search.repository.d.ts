import { HistorySearchDocument } from '@modules/shared/entities/history-search.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { HistorySearchRepositoryInterface } from '../interfaces/history-search.interface';
export declare class HistorySearchRepository extends BaseRepositoryAbstract<HistorySearchDocument> implements HistorySearchRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<HistorySearchDocument>);
}
