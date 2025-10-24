import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import {
  EmailTemplate,
  EmailTemplateDocument,
} from '@modules/shared/entities/email-template.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { EmailTemplateRepositoryInterface } from '../interfaces/email-template.interface';

@Injectable()
export class EmailTemplateRepository
  extends BaseRepositoryAbstract<EmailTemplateDocument>
  implements EmailTemplateRepositoryInterface
{
  constructor(
    @InjectModel(EmailTemplate.name)
    private readonly user_model: Model<EmailTemplateDocument>,
  ) {
    super(user_model);
  }

  async findAllWithSubFields(
    condition: FilterQuery<EmailTemplateDocument>,
    projection?: string,
    options?: any,
    populate?: string[] | any,
  ): Promise<FindAllResponse<any>> {
    const [count, items] = await Promise.all([
      this.user_model.countDocuments({ ...condition, deleted_at: null }),
      this.user_model
        .find({ ...condition, deleted_at: null }, projection, options)
        .populate(populate),
    ]);
    return {
      count,
      items,
    };
  }

  async getEmailTemplateWithRole(user_id: string): Promise<EmailTemplate> {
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
