import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { Vendor, VendorDocument } from '@modules/vendor/entities/vendor.entity';
import { VendorRepositoryInterface } from '@modules/vendor/interfaces/vendor.interface';

@Injectable()
export class VendorRepository
    extends BaseRepositoryAbstract<VendorDocument>
    implements VendorRepositoryInterface {
    constructor(
        @InjectModel(Vendor.name)
        private readonly main_model: Model<VendorDocument>,
    ) {
        super(main_model);
    }

}
