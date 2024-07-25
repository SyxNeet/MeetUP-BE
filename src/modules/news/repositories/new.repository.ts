import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { New, NewDocument } from '../../shared/entities/new.entity';
import { NewRepositoryInterface } from '../interfaces/new.interface';

@Injectable()
export class NewRepository
    extends BaseRepositoryAbstract<NewDocument>
    implements NewRepositoryInterface {
    constructor(
        @InjectModel(New.name)
        private readonly main_model: Model<NewDocument>,
    ) {
        super(main_model);
    }

}
