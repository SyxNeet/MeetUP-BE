import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Special, SpecialDocument } from '../../shared/entities/special.entity';
import { SpecialRepositoryInterface } from '../interfaces/special.interface';

@Injectable()
export class SpecialRepository
    extends BaseRepositoryAbstract<SpecialDocument>
    implements SpecialRepositoryInterface {
    constructor(
        @InjectModel(Special.name)
        private readonly main_model: Model<SpecialDocument>,
    ) {
        super(main_model);
    }

}
