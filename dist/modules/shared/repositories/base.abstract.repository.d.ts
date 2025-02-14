/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
/// <reference types="mongoose/types/inferrawdoctype" />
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
