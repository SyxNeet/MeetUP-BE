import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { FilterQuery, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { NoticationTemplate, NoticationTemplateDocument } from '@modules/shared/entities/notication-template.entity';

export interface NoticationTemplateRepositoryInterface
	extends BaseRepositoryInterface<NoticationTemplate> {
	findAllWithSubFields(
		condition: FilterQuery<NoticationTemplateDocument>,
		projection?: string,
		options?: any,
		populate?: string[] | any,
	): Promise<FindAllResponse<NoticationTemplate>>;
	getNoticationTemplateWithRole(user_id: string): Promise<NoticationTemplate>;
}
