import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { UsersRepositoryInterface } from './interfaces/users.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UserRolesService } from '@modules/user-roles/user-roles.service';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { User } from '@modules/shared/entities/user.entity';
export declare class UsersService extends BaseServiceAbstract<User> {
    private readonly users_repository;
    private readonly user_roles_service;
    constructor(users_repository: UsersRepositoryInterface, user_roles_service: UserRolesService);
    create(create_dto: CreateUserDto): Promise<User>;
    findAll(filter: any, projection?: string, options?: object): Promise<FindAllResponse<User>>;
    getUserByEmail(email: string): Promise<User>;
    getUserWithRole(user_id: string): Promise<User>;
    setCurrentRefreshToken(id: string, hashed_token: string): Promise<void>;
}
