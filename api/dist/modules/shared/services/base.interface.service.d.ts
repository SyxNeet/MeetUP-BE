import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';
export interface Write<T> {
    create(item: T | any): Promise<T>;
    update(id: IdMongodb, item: Partial<T>): Promise<T>;
    remove(id: IdMongodb): Promise<boolean>;
}
export interface Read<T> {
    findAll(filter?: object, projection?: string | object, options?: object): Promise<FindAllResponse<T>>;
    findOne(id: IdMongodb): Promise<T>;
    findOneByCondition(filter: Partial<T>): Promise<T>;
}
export interface BaseServiceInterface<T> extends Write<T>, Read<T> {
}
