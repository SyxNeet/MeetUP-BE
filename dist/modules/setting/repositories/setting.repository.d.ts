import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { SettingDocument } from '../../shared/entities/setting.entity';
import { SettingRepositoryInterface } from '../interfaces/setting.interface';
export declare class SettingRepository extends BaseRepositoryAbstract<SettingDocument> implements SettingRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<SettingDocument>);
}
