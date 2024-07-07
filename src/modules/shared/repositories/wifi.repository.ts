import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { Vendor, VendorDocument } from '@modules/vendor/entities/vendor.entity';
import { VendorRepositoryInterface } from '@modules/vendor/interfaces/vendor.interface';
import { Wifi, WifiDocument } from '../entities/wifi.entity';
import { WifiRepositoryInterface } from '../interfaces/wifi.interface';

@Injectable()
export class WifiRepository
    extends BaseRepositoryAbstract<WifiDocument>
    implements WifiRepositoryInterface {
    constructor(
        @InjectModel(Wifi.name)
        private readonly main_model: Model<WifiDocument>,
    ) {
        super(main_model);
    }
    async getVendorByName(name: string): Promise<Wifi> {
        return await this.main_model
            .findOne({
                name: name
            })
            .populate([
                {
                    path: 'vendorId', transform: (vedorId: Vendor) => {
                        return vedorId
                    }
                },
            ]);
    }
}
