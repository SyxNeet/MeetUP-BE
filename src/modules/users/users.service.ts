import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { UsersRepositoryInterface } from './interfaces/users.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UserRolesService } from '@modules/user-roles/user-roles.service';
import { USER_ROLE } from '@modules/user-roles/entities/user-role.entity';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { User } from '@modules/shared/entities/user.entity';

@Injectable()
export class UsersService extends BaseServiceAbstract<User> {
  constructor(
    @Inject('UsersRepositoryInterface')
    private readonly users_repository: UsersRepositoryInterface,
    private readonly user_roles_service: UserRolesService,
  ) {
    super(users_repository);
  }

  async create(create_dto: CreateUserDto): Promise<User> {
    let user_role = await this.user_roles_service.findOneByCondition({
      name: USER_ROLE.USER,
    });
    if (!user_role) {
      user_role = await this.user_roles_service.create({
        name: USER_ROLE.USER,
      });
    }
    const user = await this.users_repository.create({
      ...create_dto,
      role: user_role,
    });
    return user;
  }

  async findAll(
    filter: any,
    projection?: string,
    options?: object,
  ): Promise<FindAllResponse<User>> {
    let queryFilter: any = {};
    if (filter?.name) {
      queryFilter.name = { $regex: new RegExp(filter?.name, 'i') }
    }
    return await this.users_repository.findAllWithSubFields(
      queryFilter,
      projection,
      options,
      ['role', 'provider_code'],
    );
  }

  async getUserByEmail(email: string): Promise<User> {
    try {
      const user = await this.users_repository.findOneByCondition({ email });
      if (!user) {
        throw new NotFoundException();
      }
      return user;
    } catch (error) {
      throw error;
    }
  }

  async getUserWithRole(user_id: string): Promise<User> {
    try {
      return await this.users_repository.getUserWithRole(user_id);
    } catch (error) {
      throw error;
    }
  }

  async setCurrentRefreshToken(
    id: string,
    hashed_token: string,
  ): Promise<void> {
    try {
      await this.users_repository.update(id, {
        current_refresh_token: hashed_token,
      });
    } catch (error) {
      throw error;
    }
  }
}
