import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, PopulateOptions } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import { EmailTemplate, EmailTemplateDocument } from '@modules/shared/entities/email-template.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { EmailTemplateRepositoryInterface } from '../interfaces/email-template.interface';

@Injectable()
export class EmailTemplateRepository
	extends BaseRepositoryAbstract<EmailTemplateDocument>
	implements EmailTemplateRepositoryInterface {
	constructor(
		@InjectModel(EmailTemplate.name)
		private readonly user_model: Model<EmailTemplateDocument>,
	) {
		super(user_model);
	}
}
