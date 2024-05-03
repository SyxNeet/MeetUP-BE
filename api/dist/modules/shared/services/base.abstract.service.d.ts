import { BaseEntity } from '@modules/shared/base/base.entity';
import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';
import { BaseServiceInterface } from './base.interface.service';
import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
export declare abstract class BaseServiceAbstract<T extends BaseEntity> implements BaseServiceInterface<T> {
    private readonly repository;
    constructor(repository: BaseRepositoryInterface<T>);
    create(create_dto: T | any): Promise<T>;
    findAll(filter?: object, projection?: string | object, options?: object): Promise<FindAllResponse<T>>;
    findOne(id: IdMongodb): Promise<T>;
    findOneByCondition(filter: Partial<T>): Promise<T>;
    update(id: IdMongodb, update_dto: Partial<T>): Promise<T>;
    remove(id: IdMongodb): Promise<boolean>;
}
