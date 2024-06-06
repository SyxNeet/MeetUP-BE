import { Curency, CurencyDocument } from '@modules/curency/entities/curency.entity';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { CurencyRepositoryInterface } from '@modules/curency/interfaces/curency.interface';

@Injectable()
export class CurencyRepository
    extends BaseRepositoryAbstract<CurencyDocument>
    implements CurencyRepositoryInterface {
    constructor(
        @InjectModel(Curency.name)
        private readonly main_model: Model<CurencyDocument>,
    ) {
        super(main_model);
    }
}
