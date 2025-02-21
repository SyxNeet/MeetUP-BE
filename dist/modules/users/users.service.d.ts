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
