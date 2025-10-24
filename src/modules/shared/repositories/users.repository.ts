import { UsersRepositoryInterface } from '@modules/users/interfaces/users.interface';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { UserRole } from '@modules/user-roles/entities/user-role.entity';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import { User, UserDocument } from '../entities/user.entity';

@Injectable()
export class UsersRepository
  extends BaseRepositoryAbstract<UserDocument>
  implements UsersRepositoryInterface
{
  constructor(
    @InjectModel(User.name)
    private readonly user_model: Model<UserDocument>,
  ) {
    super(user_model);
  }

  async findAllWithSubFields(
    condition: FilterQuery<UserDocument>,
    projection?: string,
    options?: any,
    populate?: string[] | any,
  ): Promise<FindAllResponse<UserDocument>> {
    const [count, items] = await Promise.all([
      this.user_model.countDocuments({ ...condition, deleted_at: null }),
      this.user_model
        .find({ ...condition, deleted_at: null }, projection, options)
        .populate(populate)
        .lean(),
    ]);
    return {
      count,
      items: items as UserDocument[],
    };
  }

  async getUserWithRole(user_id: string): Promise<User> {
    return await this.user_model.findById(user_id, '-password').populate([
      {
        path: 'role',
        transform: (role: UserRole) => {
          return role.name;
        },
      },
      {
        path: 'lang',
        transform: (item: Lang) => {
          return item;
        },
      },
      {
        path: 'curency',
        transform: (item: Curency) => {
          return item;
        },
      },
    ]);
  }
}
