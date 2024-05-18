import { Lang, LangDocument } from '@modules/langs/entities/lang.entity';
import { LangRepositoryInterface } from '@modules/langs/interfaces/lang.interface';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';

@Injectable()
export class LangRepository
    extends BaseRepositoryAbstract<LangDocument>
    implements LangRepositoryInterface {
    constructor(
        @InjectModel(Lang.name)
        private readonly lang_model: Model<LangDocument>,
    ) {
        super(lang_model);
    }
}
