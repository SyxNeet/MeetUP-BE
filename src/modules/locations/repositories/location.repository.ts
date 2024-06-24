import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Location, LocationDocument } from '../../shared/entities/location.entity';
import { LocationRepositoryInterface } from '../interfaces/location.interface';

@Injectable()
export class LocationRepository
    extends BaseRepositoryAbstract<LocationDocument>
    implements LocationRepositoryInterface {
    constructor(
        @InjectModel(Location.name)
        private readonly main_model: Model<LocationDocument>,
    ) {
        super(main_model);
    }

}
