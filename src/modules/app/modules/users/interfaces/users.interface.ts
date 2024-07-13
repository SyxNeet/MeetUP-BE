import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { User, UserDocument } from '@modules/shared/entities/user.entity';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { FilterQuery } from 'mongoose';

export interface UsersRepositoryInterface
	extends BaseRepositoryInterface<User> {
	findAllWithSubFields(
		condition: FilterQuery<UserDocument>,
		projection?: string,
		populate?: string[] | any,
	): Promise<FindAllResponse<User>>;
	getUserWithRole(user_id: string): Promise<User>;
}
