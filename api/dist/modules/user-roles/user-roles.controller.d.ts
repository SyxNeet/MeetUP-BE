import { UserRolesService } from './user-roles.service';
import { CreateUserRoleDto } from './dto/create-user-role.dto';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { UserRole } from './entities/user-role.entity';
export declare class UserRolesController {
    private readonly user_roles_service;
    constructor(user_roles_service: UserRolesService);
    create(create_user_role_dto: CreateUserRoleDto): Promise<UserRole>;
    findAll(): Promise<import("../shared/types/common.type").FindAllResponse<UserRole>>;
    findOne(id: string): Promise<UserRole>;
    update(id: string, update_user_role_dto: UpdateUserRoleDto): Promise<UserRole>;
    remove(id: string): Promise<boolean>;
}
