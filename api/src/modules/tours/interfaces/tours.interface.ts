import { BaseRepositoryInterface } from '@repositories/base/base.interface.repository';
import { FilterQuery, PopulateOptions } from 'mongoose';
import { FindAllResponse } from 'src/types/common.type';
import { Tour, TourDocument } from '../entities/tour.entity';

export interface ToursRepositoryInterface extends BaseRepositoryInterface<Tour> {

	findAllWithSubFields(
		condition: FilterQuery<TourDocument>,
		projection?: string,
		populate?: string[] | any,
	): Promise<FindAllResponse<Tour>>;

	getUserWithRole(user_id: string): Promise<Tour>;
}
