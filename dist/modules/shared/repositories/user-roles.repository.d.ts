import { Model } from 'mongoose';
import { UserRoleDocument } from '@modules/user-roles/entities/user-role.entity';
import { UserRolesRepositoryInterface } from '@modules/user-roles/interfaces/user-roles.interface';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class UserRolesRepository extends BaseRepositoryAbstract<UserRoleDocument> implements UserRolesRepositoryInterface {
    private readonly user_role_model;
    constructor(user_role_model: Model<UserRoleDocument>);
}
