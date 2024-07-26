import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { FilterQuery, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { Notication, NoticationDocument } from '@modules/shared/entities/notication.entity';

export interface NoticationRepositoryInterface
	extends BaseRepositoryInterface<Notication> {
	findAllWithSubFields(
		condition: FilterQuery<NoticationDocument>,
		projection?: string,
		options?: any,
		populate?: string[] | any,
	): Promise<FindAllResponse<Notication>>;
	getNoticationWithRole(user_id: string): Promise<Notication>;
}
