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
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { UsersRepositoryInterface } from './interfaces/users.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UserRolesService } from '@modules/user-roles/user-roles.service';
import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';
import { User } from '@modules/shared/entities/user.entity';
import { ResuserDto } from './dto/res.user.dto';
import { Model } from 'mongoose';
import { ReqUserListDto } from './dto/req.user.dto';
export declare class UsersService extends BaseServiceAbstract<User> {
    protected userModel: Model<User>;
    private readonly users_repository;
    private readonly user_roles_service;
    constructor(userModel: Model<User>, users_repository: UsersRepositoryInterface, user_roles_service: UserRolesService);
    create(create_dto: CreateUserDto): Promise<User>;
    findOneById(id: IdMongodb): Promise<ResuserDto>;
    findAll(filter: any, projection?: string, options?: object): Promise<FindAllResponse<User>>;
    findAllUser(query: ReqUserListDto): Promise<{
        count: any;
        items: any[];
    }>;
    getUserByEmail(email: string): Promise<User>;
    getUserWithRole(user_id: string): Promise<User>;
    setCurrentRefreshToken(id: string, hashed_token: string): Promise<void>;
}
