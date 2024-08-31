import { FilterQuery, QueryOptions } from 'mongoose';
import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';

export interface BaseRepositoryInterface<T> {
	create(dto: T | any): Promise<T>;

	findOneById(id: IdMongodb, projection?: string, option?: object): Promise<T>;

	findOneByCondition(condition?: object, projection?: string | object, option?: QueryOptions<T>): Promise<T>;

	findAll(
		condition: FilterQuery<T>,
		projection?: string | object,
		options?: QueryOptions<T>,
	): Promise<FindAllResponse<T>>;

	findCount(
		condition: FilterQuery<T>,
		projection?: string | object,
		options?: QueryOptions<T>,
	): Promise<number>;

	findAllNoCount(
		condition: FilterQuery<T>,
		projection?: string | object,
		options?: QueryOptions<T>,
	): Promise<T[]>;

	update(id: IdMongodb, dto: Partial<T>): Promise<T>;

	updateCondition(condition: FilterQuery<T>, dto: Partial<T>): Promise<boolean>;

	softDelete(id: IdMongodb): Promise<boolean>;

	permanentlyDelete(id: IdMongodb): Promise<boolean>;

	active(id: IdMongodb): Promise<T>;
}
