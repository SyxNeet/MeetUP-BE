import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { Wifi, WifiDocument } from '../entities/wifi.entity';
import { WifiRepositoryInterface } from '../interfaces/wifi.interface';
export declare class WifiRepository extends BaseRepositoryAbstract<WifiDocument> implements WifiRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<WifiDocument>);
    getVendorByName(name: string): Promise<Wifi>;
}
