import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Setting, SettingDocument } from '../../shared/entities/setting.entity';
import { SettingRepositoryInterface } from '../interfaces/setting.interface';

@Injectable()
export class SettingRepository
    extends BaseRepositoryAbstract<SettingDocument>
    implements SettingRepositoryInterface {
    constructor(
        @InjectModel(Setting.name)
        private readonly main_model: Model<SettingDocument>,
    ) {
        super(main_model);
    }

}
