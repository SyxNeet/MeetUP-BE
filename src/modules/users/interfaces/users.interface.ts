import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { FilterQuery, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { User, UserDocument } from '@modules/shared/entities/user.entity';

export interface UsersRepositoryInterface
	extends BaseRepositoryInterface<User> {
	findAllWithSubFields(
		condition: FilterQuery<UserDocument>,
		projection?: string,
		options?: any,
		populate?: string[] | any,
	): Promise<FindAllResponse<User>>;
	getUserWithRole(user_id: string): Promise<User>;
}
