import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { WifiRepositoryInterface } from '../interfaces/wifi.interface';
import { WifiDocument } from '@modules/shared/entities/wifi.entity';
export declare class WifiRepository extends BaseRepositoryAbstract<WifiDocument> implements WifiRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<WifiDocument>);
}
