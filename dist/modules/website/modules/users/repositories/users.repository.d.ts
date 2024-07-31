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
