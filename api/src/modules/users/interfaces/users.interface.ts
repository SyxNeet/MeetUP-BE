import { User, UserDocument } from '@modules/users/entities/user.entity';
import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { FilterQuery, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';

export interface UsersRepositoryInterface
	extends BaseRepositoryInterface<User> {
	findAllWithSubFields(
		condition: FilterQuery<UserDocument>,
		projection?: string,
		populate?: string[] | any,
	): Promise<FindAllResponse<User>>;
	getUserWithRole(user_id: string): Promise<User>;
}
