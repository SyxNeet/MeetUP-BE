import { Model } from 'mongoose';
import { EmailTemplateDocument } from '@modules/shared/entities/email-template.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { EmailTemplateRepositoryInterface } from '../interfaces/email-template.interface';
export declare class EmailTemplateRepository extends BaseRepositoryAbstract<EmailTemplateDocument> implements EmailTemplateRepositoryInterface {
    private readonly user_model;
    constructor(user_model: Model<EmailTemplateDocument>);
}
