import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TravelType, TravelTypeDocument } from '@modules/travel-type/entities/travel.type.entity';
import { TravelTypeRepositoryInterface } from '@modules/travel-type/interfaces/travel-type.interface';

@Injectable()
export class TravelTypeRepository
    extends BaseRepositoryAbstract<TravelTypeDocument>
    implements TravelTypeRepositoryInterface {
    constructor(
        @InjectModel(TravelType.name)
        private readonly main_model: Model<TravelTypeDocument>,
    ) {
        super(main_model);
    }

}
