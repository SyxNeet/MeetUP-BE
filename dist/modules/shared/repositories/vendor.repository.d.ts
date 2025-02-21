import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { VendorDocument } from '@modules/vendor/entities/vendor.entity';
import { VendorRepositoryInterface } from '@modules/vendor/interfaces/vendor.interface';
export declare class VendorRepository extends BaseRepositoryAbstract<VendorDocument> implements VendorRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<VendorDocument>);
}
