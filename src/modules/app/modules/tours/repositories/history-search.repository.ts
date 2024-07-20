import { HistorySearch, HistorySearchDocument } from '@modules/shared/entities/history-search.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HistorySearchRepositoryInterface } from '../interfaces/history-search.interface';

@Injectable()
export class HistorySearchRepository
    extends BaseRepositoryAbstract<HistorySearchDocument>
    implements HistorySearchRepositoryInterface {
    constructor(
        @InjectModel(HistorySearch.name)
        private readonly main_model: Model<HistorySearchDocument>,
    ) {
        super(main_model);
    }
}
