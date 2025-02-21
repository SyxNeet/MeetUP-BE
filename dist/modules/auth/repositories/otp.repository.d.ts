import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { OtpDocument } from '../../shared/entities/otp.entity';
import { OtpRepositoryInterface } from '../interfaces/otp.interface';
export declare class OtpRepository extends BaseRepositoryAbstract<OtpDocument> implements OtpRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<OtpDocument>);
}
