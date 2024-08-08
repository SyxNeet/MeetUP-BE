import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { FilterQuery, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { EmailTemplate, EmailTemplateDocument } from '@modules/shared/entities/email-template.entity';

export interface EmailTemplateRepositoryInterface
	extends BaseRepositoryInterface<EmailTemplate> {
}
