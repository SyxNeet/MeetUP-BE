import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { FilterQuery, PopulateOptions, QueryOptions } from 'mongoose';
import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';
import { Tour, TourDocument } from '../../shared/entities/tour.entity';

export interface ToursRepositoryInterface extends BaseRepositoryInterface<Tour> {

	findAllWithSubFields(
		condition: FilterQuery<TourDocument>,
		projection?: string,
		populate?: string[] | any,
	): Promise<FindAllResponse<Tour>>;

	getUserWithRole(user_id: string): Promise<Tour>;

	updateMo(id: IdMongodb, dto);

	findAllApp(
		condition: FilterQuery<TourDocument>,
		projection?: string | object,
		options?: QueryOptions<TourDocument>,
	): Promise<FindAllResponse<Tour>>;
}
