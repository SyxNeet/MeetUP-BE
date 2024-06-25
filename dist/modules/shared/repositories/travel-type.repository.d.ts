import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TravelTypeDocument } from '@modules/travel-type/entities/travel.type.entity';
import { TravelTypeRepositoryInterface } from '@modules/travel-type/interfaces/travel-type.interface';
export declare class TravelTypeRepository extends BaseRepositoryAbstract<TravelTypeDocument> implements TravelTypeRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<TravelTypeDocument>);
}
