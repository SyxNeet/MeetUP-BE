import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import {
  NoticationTemplate,
  NoticationTemplateDocument,
} from '@modules/shared/entities/notication-template.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { NoticationTemplateRepositoryInterface } from '../interfaces/notication-template.interface';

@Injectable()
export class NoticationTemplateRepository
  extends BaseRepositoryAbstract<NoticationTemplateDocument>
  implements NoticationTemplateRepositoryInterface
{
  constructor(
    @InjectModel(NoticationTemplate.name)
    private readonly user_model: Model<NoticationTemplateDocument>,
  ) {
    super(user_model);
  }

  async findAllWithSubFields(
    condition: FilterQuery<NoticationTemplateDocument>,
    projection?: string,
    options?: any,
    populate?: string[] | any,
  ): Promise<FindAllResponse<NoticationTemplateDocument>> {
    const [count, items] = await Promise.all([
      this.user_model.countDocuments({ ...condition, deleted_at: null }),
      this.user_model
        .find({ ...condition, deleted_at: null }, projection, options)
        .populate(populate)
        .lean(),
    ]);
    return {
      count,
      items: items as NoticationTemplateDocument[],
    };
  }

  async getNoticationTemplateWithRole(
    user_id: string,
  ): Promise<NoticationTemplate> {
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
