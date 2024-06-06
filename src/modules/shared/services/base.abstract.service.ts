import { BaseEntity } from '@modules/shared/base/base.entity';
import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';
import { BaseServiceInterface } from './base.interface.service';
import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';

export abstract class BaseServiceAbstract<T extends BaseEntity>
	implements BaseServiceInterface<T>
{
	constructor(private readonly repository: BaseRepositoryInterface<T>) {}

	async create(create_dto: T | any): Promise<T> {
		return await this.repository.create(create_dto);
	}

	async findAll(
		filter?: object,
		projection?: string | object,
		options?: object,
	): Promise<FindAllResponse<T>> {
		return await this.repository.findAll(filter, projection, options);
	}
	async findOne(id: IdMongodb) {
		return await this.repository.findOneById(id);
	}

	async findOneByCondition(filter: Partial<T>) {
		return await this.repository.findOneByCondition(filter);
	}

	async update(id: IdMongodb, update_dto: Partial<T>) {
		return await this.repository.update(id, update_dto);
	}

	async remove(id: IdMongodb) {
		return await this.repository.softDelete(id);
	}
}
