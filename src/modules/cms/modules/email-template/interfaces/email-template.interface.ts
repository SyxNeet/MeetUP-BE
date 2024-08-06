import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { FilterQuery, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { EmailTemplate, EmailTemplateDocument } from '@modules/shared/entities/email-template.entity';

export interface EmailTemplateRepositoryInterface
	extends BaseRepositoryInterface<EmailTemplate> {
	findAllWithSubFields(
		condition: FilterQuery<EmailTemplateDocument>,
		projection?: string,
		options?: any,
		populate?: string[] | any,
	): Promise<FindAllResponse<EmailTemplate>>;
	getEmailTemplateWithRole(user_id: string): Promise<EmailTemplate>;
}
