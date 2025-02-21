import { BaseEntity } from '@modules/shared/base/base.entity';
import { FilterQuery, Model, QueryOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { BaseRepositoryInterface } from '../base/base.interface.repository';
export declare abstract class BaseRepositoryAbstract<T extends BaseEntity> implements BaseRepositoryInterface<T> {
    private readonly model;
    protected constructor(model: Model<T>);
    create(dto: T | any): Promise<T | any>;
    findOneById(id: string, projection?: string, options?: QueryOptions<T>): Promise<T>;
    findOneByCondition(condition?: {}, projection?: string | object, options?: QueryOptions<T>): Promise<T>;
    findAll(condition: FilterQuery<T>, projection?: string | object, options?: QueryOptions<T>): Promise<FindAllResponse<T>>;
    findCount(condition: FilterQuery<T>, projection?: string | object, options?: QueryOptions<T>): Promise<number>;
    findAllNoCount(condition: FilterQuery<T>, projection?: string | object, options?: QueryOptions<T>): Promise<T[]>;
    update(id: string, dto: Partial<T>): Promise<T>;
    active(id: string): Promise<T>;
    updateCondition(condition: FilterQuery<T>, dto: Partial<T>): Promise<boolean>;
    softDelete(id: string): Promise<boolean>;
    permanentlyDelete(id: string): Promise<boolean>;
}
