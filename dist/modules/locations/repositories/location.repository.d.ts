import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { LocationDocument } from '../../shared/entities/location.entity';
import { LocationRepositoryInterface } from '../interfaces/location.interface';
export declare class LocationRepository extends BaseRepositoryAbstract<LocationDocument> implements LocationRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<LocationDocument>);
}
