import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import {
  Notication,
  NoticationDocument,
} from '@modules/shared/entities/notication.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { NoticationRepositoryInterface } from '../interfaces/notication.interface';

@Injectable()
export class NoticationRepository
  extends BaseRepositoryAbstract<NoticationDocument>
  implements NoticationRepositoryInterface
{
  constructor(
    @InjectModel(Notication.name)
    private readonly user_model: Model<NoticationDocument>,
  ) {
    super(user_model);
  }

  async findAllWithSubFields(
    condition: FilterQuery<NoticationDocument>,
    projection?: string,
    options?: any,
    populate?: string[] | any,
  ): Promise<FindAllResponse<NoticationDocument>> {
    const [count, items] = await Promise.all([
      this.user_model.countDocuments({ ...condition, deleted_at: null }),
      this.user_model
        .find({ ...condition, deleted_at: null }, projection, options)
        .populate(populate)
        .lean(),
    ]);
    return {
      count,
      items: items as NoticationDocument[],
    };
  }

  async getNoticationWithRole(user_id: string): Promise<Notication> {
    return await this.user_model.findById(user_id, '-password').populate([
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
