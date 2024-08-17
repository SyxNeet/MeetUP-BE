import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { UsersRepositoryInterface } from './interfaces/users.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UserRolesService } from '@modules/user-roles/user-roles.service';
import { USER_ROLE } from '@modules/user-roles/entities/user-role.entity';
import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';
import { User } from '@modules/shared/entities/user.entity';
import { ResuserDto } from './dto/res.user.dto';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { ReqUserListDto } from './dto/req.user.dto';
import * as dayjs from 'dayjs';

@Injectable()
export class UsersService extends BaseServiceAbstract<User> {
  constructor(
    @InjectModel(User.name)
    protected userModel: Model<User>,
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

  async findOneById(id: IdMongodb) {
    const userInfo = await this.users_repository.findOneById(id);
    return new ResuserDto(userInfo)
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

  async findAllUser(query: ReqUserListDto) {
    const { page, limit, name, startDate, endDate, orderBy, order } = query;
    let to, from;

    if (!endDate && !!startDate) {
      to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
      from = dayjs(endDate).startOf('month').subtract(1, 'day').hour(7).minute(0).second(0).toDate();
    }
    if (!!startDate && !endDate) {
      from = dayjs(startDate).subtract(1, 'day').hour(7).minute(0).second(0).toDate();
      to = dayjs(startDate).endOf('month').add(1, 'day').hour(17).minute(0).second(0).toDate();
    }
    if (!!startDate && !!endDate) {
      if (dayjs(startDate).diff(endDate, 'days') > 31) {
        throw new BadRequestException('The time period you selected exceeds the limit of 1 month', 'limit-day');
      }
      to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
      from = dayjs(startDate).subtract(1, 'day').hour(16).minute(0).second(0).toDate();
    }
    // if (!dateFrom && !dateTo) {
    //   to = dayjs().endOf('month').format('YYYY-MM-DD');
    //   from = dayjs().startOf('month').format('YYYY-MM-DD');
    // }

    const pipeline: any = [
      {
        $lookup: {
          from: 'vendors',
          localField: 'provider_code',
          foreignField: '_id',
          as: 'vendors',
        },
      },
      {
        $unwind: {
          path: '$vendors',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'orders',
          let: { userId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$status", "success"] },
                    { $eq: ["$customer_id", "$$userId"] },
                    { $gte: ["$updated_at", from] },
                    { $lte: ["$updated_at", to] },
                  ]
                }
              },
            },
            {
              $group:
              {
                _id: "$customer_id",
                "total": { $sum: 1 },
                "price": { $sum: "$total" },
                "price_vn": { $sum: "$price.total_convert_vn" },
              }
            }
            // { $project: { stock_item: 0, _id: 0 } }
          ],
          as: 'revenue',
        },
      },
      {
        $unwind: {
          path: '$revenue',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          'vendors.email': '$vendors.email',
          'vendors.name': '$vendors.name',
          'vendors.code': '$vendors.code',
          'vendors.companyName': '$vendors.companyName',
          'vendors.hotline': '$vendors.hotline',
          'vendors.whatsapp': '$vendors.whatsapp',
          status: 1,
          created_at: 1,
          updated_at: 1,
          name: 1,
          email: 1,
          whatsapp_contact: 1,
          lang: 1,
          avatar: 1,
          isFirstOrder: 1,
          birthday: 1,
          revenue: 1,
        },
      },
    ];
    let pipelineData: any = [];
    let pipelineCount: any = [];
    if (name) {
      pipeline.push({
        $match: {
          $or: [
            { 'name': { $regex: new RegExp(name, 'i') } },
            { 'email': { $regex: new RegExp(name, 'i') } },
          ],
        },
      });
    }
    // if (from && to) {
    //   pipeline.push({
    //     $match: {
    //       date: {
    //         $gte: from,
    //         $lte: to,
    //       },
    //     },
    //   });
    // }

    // if (from && to) {
    //   pipeline.push({
    //     $match: {
    //       updated_at: {
    //         $gte: from,
    //         $lte: to,
    //       },
    //     },
    //   });
    // }

    pipelineData = [
      ...pipeline
    ]
    if (orderBy && order) {
      pipelineData.push({
        $sort: {
          [orderBy]: order === "asc" ? 1 : -1
        }
      })
    } else {
      pipelineData.push({
        $sort: {
          updated_at: -1
        }
      })
    }
    pipelineData.push(
      {
        $skip: Number(page > 0 ? (page - 1) * limit : 0),
      },
      {
        $limit: Number(limit),
      }
    )
    pipelineCount = [
      ...pipeline,
      {
        $count: 'total',
      },
    ];
    const [listOrder, count] = await Promise.all([
      this.userModel.aggregate(pipelineData),
      this.userModel.aggregate(pipelineCount),
    ]);

    return {
      count: count[0].total || 0,
      items: listOrder,
    };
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
