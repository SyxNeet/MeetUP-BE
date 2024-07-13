import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Otp, OtpDocument } from '../../shared/entities/otp.entity';
import { OtpRepositoryInterface } from '../interfaces/otp.interface';

@Injectable()
export class OtpRepository
    extends BaseRepositoryAbstract<OtpDocument>
    implements OtpRepositoryInterface {
    constructor(
        @InjectModel(Otp.name)
        private readonly main_model: Model<OtpDocument>,
    ) {
        super(main_model);
    }

}
