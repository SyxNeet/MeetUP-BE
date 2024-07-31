import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WifiRepositoryInterface } from '../interfaces/wifi.interface';
import { Wifi, WifiDocument } from '@modules/shared/entities/wifi.entity';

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

}
