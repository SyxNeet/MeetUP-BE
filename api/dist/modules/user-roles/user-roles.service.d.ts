import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { UserRole } from './entities/user-role.entity';
import { UserRolesRepositoryInterface } from './interfaces/user-roles.interface';
export declare class UserRolesService extends BaseServiceAbstract<UserRole> {
    private readonly user_roles_repository;
    constructor(user_roles_repository: UserRolesRepositoryInterface);
}
