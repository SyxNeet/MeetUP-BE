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
import { FilterQuery, QueryOptions } from 'mongoose';
import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';
export interface BaseRepositoryInterface<T> {
    create(dto: T | any): Promise<T>;
    findOneById(id: IdMongodb, projection?: string, option?: object): Promise<T>;
    findOneByCondition(condition?: object, projection?: string | object, option?: QueryOptions<T>): Promise<T>;
    findAll(condition: FilterQuery<T>, projection?: string | object, options?: QueryOptions<T>): Promise<FindAllResponse<T>>;
    findCount(condition: FilterQuery<T>, projection?: string | object, options?: QueryOptions<T>): Promise<number>;
    findAllNoCount(condition: FilterQuery<T>, projection?: string | object, options?: QueryOptions<T>): Promise<T[]>;
    update(id: IdMongodb, dto: Partial<T>): Promise<T>;
    updateCondition(condition: FilterQuery<T>, dto: Partial<T>): Promise<boolean>;
    softDelete(id: IdMongodb): Promise<boolean>;
    permanentlyDelete(id: IdMongodb): Promise<boolean>;
    active(id: IdMongodb): Promise<T>;
}
