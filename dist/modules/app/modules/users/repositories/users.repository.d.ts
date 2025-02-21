import { UsersRepositoryInterface } from '@modules/users/interfaces/users.interface';
import { FilterQuery, Model } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { User, UserDocument } from '@modules/shared/entities/user.entity';
export declare class UsersRepository extends BaseRepositoryAbstract<UserDocument> implements UsersRepositoryInterface {
    private readonly user_model;
    constructor(user_model: Model<UserDocument>);
    findAllWithSubFields(condition: FilterQuery<UserDocument>, projection?: string, populate?: string[] | any): Promise<FindAllResponse<UserDocument>>;
    getUserWithRole(user_id: string): Promise<User>;
}
