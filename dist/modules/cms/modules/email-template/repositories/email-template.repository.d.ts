import { FilterQuery, Model } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { EmailTemplate, EmailTemplateDocument } from '@modules/shared/entities/email-template.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { EmailTemplateRepositoryInterface } from '../interfaces/email-template.interface';
export declare class EmailTemplateRepository extends BaseRepositoryAbstract<EmailTemplateDocument> implements EmailTemplateRepositoryInterface {
    private readonly user_model;
    constructor(user_model: Model<EmailTemplateDocument>);
    findAllWithSubFields(condition: FilterQuery<EmailTemplateDocument>, projection?: string, options?: any, populate?: string[] | any): Promise<FindAllResponse<EmailTemplateDocument>>;
    getEmailTemplateWithRole(user_id: string): Promise<EmailTemplate>;
}
